import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AssetManager } from '../src/engine/assets/AssetManager.ts';
import { resolveGraphicsPresetProfile } from '../src/engine/assets/AssetRegistry.ts';
import {
  KOZHIKODE_LANDMARKS,
  LOCAL_FAVORS_CATALOG,
  STREET_VENDORS_CATALOG,
  VEHICLE_UPGRADES_CATALOG,
  findNearestInteractiveBench,
  findNearestStreetVendor,
} from '../src/engine/delivery/LifestyleCatalog.ts';
import {
  LifestyleProgression,
  createDefaultProgressionState,
  sanitizeProgressionState,
} from '../src/engine/delivery/LifestyleProgression.ts';
import { resolveContextualInteraction } from '../src/engine/interaction/InteractionResolver.ts';
import { createDefaultSettings } from '../src/engine/persistence/IndexedDBStorage.ts';
import { ArjunAnimator } from '../src/engine/player/ArjunAnimator.ts';
import { createArjunCharacterRig } from '../src/engine/player/ArjunCharacterModel.ts';
import type { PlayerMoveResult } from '../src/engine/player/PlayerController.ts';
import { MaterialLibrary } from '../src/engine/rendering/MaterialLibrary.ts';
import type { EngineHudSnapshot } from '../src/engine/types.ts';
import { VehicleController } from '../src/engine/vehicle/VehicleController.ts';
import { getVehiclePhysicsProfile } from '../src/engine/vehicle/VehiclePhysicsProfiles.ts';
import { getWalkableShoreXAtZ } from '../src/engine/world/GeoProjection.ts';
import { getGroundHeightAt } from '../src/engine/world/KozhikodeGeography.ts';
import { WorldStreamer } from '../src/engine/world/WorldStreamer.ts';
import { DeliveryAndLifeModal } from '../src/ui/DeliveryAndLifeModal.tsx';
import { HudOverlay } from '../src/ui/HudOverlay.tsx';
import { NpcDialogueBanner } from '../src/ui/NpcDialogueBanner.tsx';
import { ShopMenuDrawer } from '../src/ui/ShopMenuDrawer.tsx';

function withMockCanvasDocument<T>(fn: () => T): T {
  const prevDoc = globalThis.document;
  Object.assign(globalThis, {
    document: {
      createElement: () => ({
        width: 0,
        height: 0,
        getContext: () => null,
      }),
    },
  });
  try {
    return fn();
  } finally {
    Object.assign(globalThis, { document: prevDoc });
  }
}

function createBaseSnapshot(overrides: Partial<EngineHudSnapshot> = {}): EngineHudSnapshot {
  return {
    mode: 'playing',
    cameraMode: 'free_inspect',
    cameraPreset: 'standard',
    cameraX: -66,
    cameraZ: 4,
    cameraYaw: Math.PI,
    playerX: -66,
    playerZ: 4,
    playerLat: 11.254,
    playerLon: 75.774,
    playerHeading: -Math.PI / 2,
    isMoving: false,
    isSprinting: false,
    isGrounded: true,
    pointerLocked: false,
    weatherLabel: 'Golden Haze',
    movementGait: 'idle',
    animationState: 'idle',
    districtName: 'Kozhikode Beach',
    talukName: 'Kozhikode Taluk',
    biome: 'coastal',
    clockFormatted: '17:42',
    activeChunks: 9,
    totalRegions: 19,
    gazetteerCount: 54,
    nearHome: false,
    homeDistanceMeters: 165,
    isSeated: false,
    seatedBenchName: null,
    watchingSunset: false,
    nearbyBench: null,
    nearbyVendor: null,
    nearbyBuilding: null,
    nearbyInteraction: null,
    activeShopMenu: null,
    activeDialogue: null,
    activeDestination: null,
    vehicle: null,
    progression: createDefaultProgressionState(),
    audio: {
      unlocked: true,
      suspended: false,
      muted: false,
      masterVolume: 0.8,
      musicVolume: 0.72,
      sfxVolume: 0.85,
      ambientVolume: 0.78,
      activeMusicContext: 'exploration',
      activeMusicLabel: 'Arabian Sea Twilight',
      activeAmbienceLabel: 'Kozhikode Beach Surf',
      cachedBuffers: 10,
      positionalSources: 0,
    },
    showDebugGrid: false,
    activeSlotId: 'slot_auto_phase1',
    storageMode: 'indexeddb',
    capabilities: null,
    settings: createDefaultSettings(),
    metrics: {
      fps: 60,
      cpuFrameMsP50: 4.1,
      cpuFrameMsP95: 6.5,
      lastStepMs: 3.9,
      drawCalls: 115,
      triangles: 42000,
      geometries: 80,
      textures: 16,
      jsHeapMb: 68,
      activeFixedSteps: 1,
    },
    slots: [],
    lastError: null,
    ...overrides,
  };
}

test('Phase 9.1: Economy enforces non-negative rupee balance, records ledger, and sanitizes v1/v2 state', () => {
  const prog = new LifestyleProgression(createDefaultProgressionState());
  assert.equal(prog.getState().schemaVersion, 2);
  assert.equal(prog.getState().walletBalanceInr, 250);

  const teaSpend = prog.spendCurrency(15, 'tea', 'Samovar Meter Chai · Coastal Tea Shop');
  assert.equal(teaSpend.ok, true);
  assert.equal(prog.getState().walletBalanceInr, 235);
  assert.equal(prog.getState().totalSpentInr, 15);
  assert.equal(prog.getState().transactions.length, 1);
  assert.equal(prog.getState().transactions[0].kind, 'spend');

  const zeroSpend = prog.spendCurrency(0, 'tea', 'Invalid Free');
  assert.equal(zeroSpend.ok, false);
  const negSpend = prog.spendCurrency(-50, 'tea', 'Invalid Negative');
  assert.equal(negSpend.ok, false);

  const overSpend = prog.spendCurrency(999, 'food', 'Luxury Feast');
  assert.equal(overSpend.ok, false);
  assert.equal(prog.getState().walletBalanceInr, 235);

  const earn = prog.earnCurrency(120, 'favor', 'Local Favour Reward');
  assert.equal(earn.transaction?.balanceAfterInr, 355);
  assert.equal(prog.getState().transactions[0].kind, 'earn');

  const v1Sanitized = sanitizeProgressionState({
    schemaVersion: 1,
    walletBalanceInr: -40,
    completedDeliveries: 2,
  });
  assert.equal(v1Sanitized.schemaVersion, 2);
  assert.equal(v1Sanitized.walletBalanceInr, 0);
  assert.ok(Array.isArray(v1Sanitized.discoveredLandmarks));
  assert.ok(Array.isArray(v1Sanitized.completedActivities));
  assert.ok(Array.isArray(v1Sanitized.transactions));
  assert.equal(typeof v1Sanitized.vehicleUpgrades, 'object');
});

test('Phase 9.2: Vehicle upgrades apply real physics multipliers in VehicleController and LifestyleProgression', () => {
  const prog = new LifestyleProgression({
    ...createDefaultProgressionState(),
    walletBalanceInr: 1500,
    ownedVehicleModels: ['suzuki_access_125'],
  });

  const baseProfile = getVehiclePhysicsProfile('suzuki_access_125');
  const controller = new VehicleController('suzuki_access_125', {
    x: 0,
    y: 0,
    z: 0,
    heading: 0,
  });

  const upgRes = prog.purchaseVehicleUpgrade('suzuki_access_125', 'engine_tune');
  assert.equal(upgRes.ok, true);
  assert.equal(prog.getVehicleUpgrades('suzuki_access_125').includes('engine_tune'), true);

  const balanceAfterEngine = prog.getState().walletBalanceInr;
  const dupRes = prog.purchaseVehicleUpgrade('suzuki_access_125', 'engine_tune');
  assert.equal(dupRes.ok, false);
  assert.equal(prog.getState().walletBalanceInr, balanceAfterEngine);

  assert.equal(prog.purchaseVehicleUpgrade('suzuki_access_125', 'coastal_grip_tires').ok, true);
  assert.equal(prog.purchaseVehicleUpgrade('suzuki_access_125', 'comfort_suspension').ok, true);
  assert.equal(prog.getState().completedActivities.includes('upgrade_vehicle'), true);

  controller.applyUpgrades(prog.getVehicleUpgrades('suzuki_access_125'));
  assert.ok(
    controller.profile.maxForwardSpeedMps > baseProfile.maxForwardSpeedMps * 1.1,
    'Engine tune should increase maxForwardSpeedMps',
  );
  assert.ok(
    controller.profile.accelerationMps2 > baseProfile.accelerationMps2 * 1.15,
    'Engine tune should increase accelerationMps2',
  );
  assert.ok(
    controller.profile.tireGrip > baseProfile.tireGrip * 1.25,
    'Coastal grip tires should increase tireGrip',
  );
  assert.ok(
    controller.profile.brakeForceMps2 > baseProfile.brakeForceMps2 * 1.25,
    'Comfort brakes upgrade should increase brakeForceMps2',
  );
  assert.equal(VEHICLE_UPGRADES_CATALOG.length, 3);
});

test('Phase 9.3: Kozhikode Beach stairs, walkable sands, segmented seawalls, and 3D street vendors stream cleanly', () => {
  assert.equal(getWalkableShoreXAtZ(0), -94.5);
  assert.ok(getWalkableShoreXAtZ(120) <= -90);

  for (const stairZ of [-18, 12, 118]) {
    const promenadeH = getGroundHeightAt(-67.8, stairZ);
    const midStairH = getGroundHeightAt(-68.6, stairZ);
    const sandH = getGroundHeightAt(-71.5, stairZ);
    assert.ok(
      promenadeH >= midStairH && midStairH >= sandH,
      `Stair at z=${stairZ} should slope downward toward beach`,
    );
  }

  withMockCanvasDocument(() => {
    const mats = new MaterialLibrary(new AssetManager());
    const preset = resolveGraphicsPresetProfile('medium');
    const streamer = new WorldStreamer(mats, preset);
    streamer.update(0, 0, 0);
    streamer.update(0.05, -50, 0);
    const colliders = streamer.getActiveColliders();

    const seawalls = colliders.filter(
      (c) => c.kind === 'wall' && c.minX <= -70 && c.maxX >= -68.5 && c.maxX <= -67.5,
    );
    assert.ok(seawalls.length >= 2, 'Beach seawall should be segmented around stairs');

    for (const stairZ of [-18, 12, 118]) {
      const blocked = seawalls.some(
        (c) => -69 >= c.minX && -69 <= c.maxX && stairZ >= c.minZ && stairZ <= c.maxZ,
      );
      assert.equal(
        blocked,
        false,
        `Coastal stairway at z=${stairZ} must not be blocked by a seawall collider`,
      );
    }

    // All street vendors inside loaded central/beach chunks have matching prop colliders
    for (const vendor of STREET_VENDORS_CATALOG) {
      const hasCollider = colliders.some(
        (c) =>
          c.kind === 'prop' &&
          vendor.x >= c.minX &&
          vendor.x <= c.maxX &&
          vendor.z >= c.minZ &&
          vendor.z <= c.maxZ,
      );
      assert.equal(hasCollider, true, `Street vendor ${vendor.id} should register cart collider`);
    }
  });
});

test('Phase 9.4: Sustained bench seating preserves contextual drink/snack prop lifecycle', () => {
  const rig = createArjunCharacterRig();
  const animator = new ArjunAnimator();
  const idleMove: PlayerMoveResult = {
    x: -66.6,
    y: 0.18,
    visualY: 0.18,
    z: 4,
    vx: 0,
    vz: 0,
    verticalVelocity: 0,
    isGrounded: true,
    heading: -Math.PI / 2,
    turnRate: 0,
    groundSlope: 0,
    isMoving: false,
    isSprinting: false,
    speed: 0,
    movementGait: 'idle',
    accelerationState: 'idle',
  };

  animator.setSustainedSeated(true);
  assert.equal(animator.isSustainedSeated(), true);
  for (let i = 0; i < 8; i++) {
    animator.update(rig, idleMove, 0.05);
  }
  assert.ok(rig.hipL.rotation.x < -0.9, 'Seated Arjun hips should bend forward onto bench');

  animator.triggerContextualAction('drink_tea', 1.2);
  animator.update(rig, idleMove, 0.3);
  assert.equal(rig.getHeldActionProp(), 'chai');
  for (let i = 0; i < 40; i++) {
    animator.update(rig, idleMove, 0.05);
  }
  assert.equal(rig.getHeldActionProp(), 'none');

  animator.setSustainedSeated(false);
  assert.equal(animator.isSustainedSeated(), false);
});

test('Phase 9.5: InteractionResolver prioritizes stand_up, street vendors, sunset benches, and preserves existing targets', () => {
  const seated = resolveContextualInteraction({
    nearbyBuilding: null,
    nearHome: false,
    homeDistanceMeters: 160,
    isSeated: true,
    seatedBenchName: 'Kozhikode Beach Sunset Bench',
    isDriving: false,
  });
  assert.equal(seated?.kind, 'stand_up');
  assert.equal(seated?.actionLabel, 'Stand Up');

  const vendorMatch = findNearestStreetVendor(-64.2, -2, 3.8);
  assert.ok(vendorMatch);
  const vendorResolved = resolveContextualInteraction({
    nearbyBuilding: null,
    nearHome: false,
    homeDistanceMeters: 150,
    nearbyVendor: {
      id: vendorMatch.vendor.id,
      name: vendorMatch.vendor.name,
      malayalamName: vendorMatch.vendor.malayalamName,
      specialty: vendorMatch.vendor.specialty,
      distanceMeters: vendorMatch.distanceMeters,
    },
    isDriving: false,
  });
  assert.equal(vendorResolved?.kind, 'use_shop');
  assert.equal(vendorResolved?.actionLabel, 'Visit Stall');

  const benchMatch = findNearestInteractiveBench(-66.5, -16, 2.8);
  assert.ok(benchMatch);
  const benchResolved = resolveContextualInteraction({
    nearbyBuilding: null,
    nearHome: false,
    homeDistanceMeters: 140,
    nearbyBench: {
      id: benchMatch.bench.id,
      name: benchMatch.bench.name,
      isBeachSunset: benchMatch.bench.isBeachSunset,
      distanceMeters: benchMatch.distanceMeters,
    },
    isDriving: false,
  });
  assert.equal(benchResolved?.kind, 'sit');
  assert.equal(benchResolved?.actionLabel, 'Sit & Watch Sunset');

  const teaShop = resolveContextualInteraction({
    nearbyBuilding: {
      id: 'chai_test',
      name: 'Samovar Chai Shop',
      malayalamName: 'ചായക്കട',
      archetype: 'local_shop',
      category: 'commercial',
      ownershipStatus: 'private_commercial',
      interiorEligible: true,
      distanceMeters: 2.1,
      lat: 11.25,
      lon: 75.77,
      futureHooks: { businessTag: 'chai_peedika_kerala' },
    },
    nearHome: false,
    homeDistanceMeters: 120,
    isDriving: false,
  });
  assert.equal(teaShop?.kind, 'drink_tea');
  assert.equal(teaShop?.actionLabel, 'Drink Tea');
});

test('Phase 9.6: Landmarks, lifestyle activities, and optional local favours progress and complete with rewards', () => {
  const prog = new LifestyleProgression(createDefaultProgressionState());
  const beachLm = KOZHIKODE_LANDMARKS[0];
  assert.equal(prog.discoverLandmark(beachLm.id), true);
  assert.equal(prog.discoverLandmark(beachLm.id), false);
  assert.equal(prog.getState().discoveredLandmarks.includes(beachLm.id), true);

  assert.equal(prog.recordLifestyleActivity('walk_kozhikode_beach'), true);
  assert.equal(prog.recordLifestyleActivity('sit_on_bench'), true);

  const favor = LOCAL_FAVORS_CATALOG[0];
  const startRes = prog.startFavor(favor);
  assert.equal(startRes.ok, true);
  assert.equal(prog.getState().activeFavor?.stage, 'collect_or_visit');
  assert.equal(prog.advanceFavorStage(), true);
  assert.equal(prog.getState().activeFavor?.stage, 'return_to_npc');

  const beforeBal = prog.getState().walletBalanceInr;
  const doneRes = prog.completeActiveFavor();
  assert.equal(doneRes.ok, true);
  assert.equal(prog.getState().activeFavor, null);
  assert.equal(prog.getState().walletBalanceInr, beforeBal + favor.rewardInr);
  assert.equal(prog.getState().completedFavors.includes(favor.id), true);
  assert.equal(prog.getState().completedActivities.includes('complete_local_favor'), true);
});

test('Phase 9.7: Phase 9 UI components (ShopMenuDrawer, NpcDialogueBanner, Seated HUD, Journal & Garage Upgrades) render cleanly', () => {
  const vendor = STREET_VENDORS_CATALOG[0];
  const shopHtml = renderToStaticMarkup(
    React.createElement(ShopMenuDrawer, {
      menu: {
        sourceId: vendor.id,
        sourceKind: 'street_vendor',
        name: vendor.name,
        malayalamName: vendor.malayalamName,
        areaLabel: vendor.areaLabel,
        items: vendor.items,
      },
      walletBalanceInr: 220,
    }),
  );
  assert.ok(shopHtml.includes('Beach Ice Orathi') && shopHtml.includes('Peanuts Cart'));
  assert.ok(shopHtml.includes('Order &amp; Enjoy') || shopHtml.includes('Order & Enjoy'));
  assert.ok(shopHtml.includes('₹220'));

  const dialogueHtml = renderToStaticMarkup(
    React.createElement(NpcDialogueBanner, {
      dialogue: {
        id: 'ped_1',
        speakerName: LOCAL_FAVORS_CATALOG[0].npcName,
        speakerRole: LOCAL_FAVORS_CATALOG[0].npcRole,
        districtName: 'Kozhikode Beach',
        message: LOCAL_FAVORS_CATALOG[0].promptLine,
        favorOffer: LOCAL_FAVORS_CATALOG[0],
        canCompleteActiveFavor: false,
      },
    }),
  );
  assert.ok(dialogueHtml.includes(LOCAL_FAVORS_CATALOG[0].npcName));
  assert.ok(dialogueHtml.includes('Help Out'));

  const seatedHudHtml = renderToStaticMarkup(
    React.createElement(HudOverlay, {
      snapshot: createBaseSnapshot({
        isSeated: true,
        seatedBenchName: 'Kozhikode Beach Sunset Bench (North)',
        watchingSunset: true,
        nearbyBench: {
          id: 'bench_beach_north',
          name: 'Kozhikode Beach Sunset Bench (North)',
          isBeachSunset: true,
          distanceMeters: 0.4,
        },
      }),
      onPause: () => {},
      onToggleCamera: () => {},
      onToggleMute: () => {},
      onUpdateSettings: () => {},
      onHomeInteract: () => {},
      onOpenWorldMap: () => {},
      onClearDestination: () => {},
      onUiClick: () => {},
      onVirtualMove: () => {},
      onSprintHold: () => {},
    }),
  );
  assert.ok(seatedHudHtml.includes('Seated Bench Controls'));
  assert.ok(seatedHudHtml.includes('Stand Up'));
  assert.ok(seatedHudHtml.includes('Free Look'));

  const prog = new LifestyleProgression(createDefaultProgressionState());
  prog.discoverLandmark(KOZHIKODE_LANDMARKS[0].id);
  prog.recordLifestyleActivity('walk_kozhikode_beach');
  prog.spendCurrency(15, 'tea', 'Samovar Meter Chai');

  const garageModalHtml = renderToStaticMarkup(
    React.createElement(DeliveryAndLifeModal, {
      snapshot: createBaseSnapshot({ progression: prog.getState() }),
      initialTab: 'garage',
      onClose: () => {},
      onRefreshOrders: () => {},
      onAcceptOrder: () => ({ ok: true, reason: 'ok' }),
      onPickupOrder: () => ({ ok: true, reason: 'ok' }),
      onDeliverOrder: () => ({ ok: true, reason: 'ok' }),
      onCancelOrder: () => {},
      onNavigateRestaurant: () => {},
      onPurchaseUpgrade: () => ({ ok: true, reason: 'ok' }),
      onPurchaseVehicle: () => ({ ok: true, reason: 'ok' }),
      onSummonVehicle: () => ({ ok: true, reason: 'ok' }),
      onPurchaseVehicleUpgrade: () => ({ ok: true, reason: 'ok' }),
      onToggleDeliveryBag: () => {},
      onUiClick: () => {},
    }),
  );
  assert.ok(garageModalHtml.includes('Workshop Tuning'));
  assert.ok(garageModalHtml.includes('Engine +15%'));

  const journalModalHtml = renderToStaticMarkup(
    React.createElement(DeliveryAndLifeModal, {
      snapshot: createBaseSnapshot({ progression: prog.getState() }),
      initialTab: 'journal',
      onClose: () => {},
      onRefreshOrders: () => {},
      onAcceptOrder: () => ({ ok: true, reason: 'ok' }),
      onPickupOrder: () => ({ ok: true, reason: 'ok' }),
      onDeliverOrder: () => ({ ok: true, reason: 'ok' }),
      onCancelOrder: () => {},
      onNavigateRestaurant: () => {},
      onPurchaseUpgrade: () => ({ ok: true, reason: 'ok' }),
      onPurchaseVehicle: () => ({ ok: true, reason: 'ok' }),
      onSummonVehicle: () => ({ ok: true, reason: 'ok' }),
      onToggleDeliveryBag: () => {},
      onUiClick: () => {},
    }),
  );
  assert.ok(journalModalHtml.includes('Total Spent'));
  assert.ok(journalModalHtml.includes('Kozhikode Landmarks'));
  assert.ok(journalModalHtml.includes('Lifestyle Activities'));
  assert.ok(journalModalHtml.includes('Wallet Ledger'));
  assert.ok(journalModalHtml.includes('Samovar Meter Chai'));
});
