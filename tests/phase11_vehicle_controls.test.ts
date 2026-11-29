import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as THREE from 'three';

import { AssetManager } from '../src/engine/assets/AssetManager.ts';
import { CameraManager } from '../src/engine/camera/CameraManager.ts';
import { InputManager } from '../src/engine/input/InputManager.ts';
import { createDefaultSettings, IndexedDBStorage } from '../src/engine/persistence/IndexedDBStorage.ts';
import { createArjunCharacterRig } from '../src/engine/player/ArjunCharacterModel.ts';
import { ArjunAnimator } from '../src/engine/player/ArjunAnimator.ts';
import { MaterialLibrary } from '../src/engine/rendering/MaterialLibrary.ts';
import type { PlayerMoveResult } from '../src/engine/player/PlayerController.ts';
import type { EngineHudSnapshot } from '../src/engine/types.ts';
import { VehicleController } from '../src/engine/vehicle/VehicleController.ts';
import { VehicleManager } from '../src/engine/vehicle/VehicleManager.ts';
import { VEHICLE_PHYSICS_PROFILES } from '../src/engine/vehicle/VehiclePhysicsProfiles.ts';
import {
  createVehicleModelLOD,
  type VehicleFleetCategory,
  type VehicleModelId,
} from '../src/engine/world/VehicleVisualFactory.ts';
import { ControlsSettingsPanel } from '../src/ui/ControlsSettingsPanel.tsx';
import { HudOverlay } from '../src/ui/HudOverlay.tsx';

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

function createFlatEnv(
  colliders: Array<{ minX: number; maxX: number; minZ: number; maxZ: number; kind?: 'building' | 'wall' | 'prop' }> = [],
) {
  return {
    colliders,
    groundHeightFn: () => 0.16,
  };
}

function createBaseHudSnapshot(overrides: Partial<EngineHudSnapshot> = {}): EngineHudSnapshot {
  return {
    mode: 'playing',
    cameraMode: 'vehicle_chase',
    cameraPreset: 'standard',
    cameraX: 20,
    cameraZ: 10,
    cameraYaw: Math.PI,
    playerX: 20,
    playerZ: 10,
    playerLat: 11.2544,
    playerLon: 75.78,
    playerHeading: 0,
    isMoving: true,
    isSprinting: false,
    districtName: 'Mananchira Square',
    talukName: 'Kozhikode',
    biome: 'urban',
    clockFormatted: '17:36',
    activeChunks: 4,
    totalRegions: 12,
    gazetteerCount: 25,
    nearHome: false,
    homeDistanceMeters: 120,
    activeDestination: null,
    vehicle: null,
    audio: {
      unlocked: true,
      suspended: false,
      muted: false,
      masterVolume: 0.8,
      musicVolume: 0.65,
      sfxVolume: 0.85,
      ambientVolume: 0.75,
      activeMusicContext: 'exploration',
      activeMusicLabel: 'Malabar Breeze',
      activeAmbienceLabel: 'Kozhikode City',
      cachedBuffers: 12,
      positionalSources: 4,
    },
    showDebugGrid: false,
    activeSlotId: 'slot_auto_phase1',
    storageMode: 'memory_fallback',
    capabilities: null,
    settings: createDefaultSettings(),
    metrics: {
      fps: 120,
      minFps: 90,
      avgFrameMs: 8.3,
      cpuFrameMsP50: 4.1,
      cpuFrameMsP95: 7.2,
      lastStepMs: 4.1,
      drawCalls: 42,
      triangles: 22000,
      geometries: 110,
      textures: 14,
      jsHeapMb: 80,
      activeFixedSteps: 1,
      activeNpcs: 10,
      activeVehicles: 8,
      resolutionScale: 1,
      deviceProfile: 'desktop_high_refresh',
    },
    slots: [],
    lastError: null,
    ...overrides,
  };
}

test('All 8 vehicle categories build distinct 3D steering mechanisms and compact LODs', () => {
  withMockCanvasDocument(() => {
    const assets = new AssetManager();
    const mats = new MaterialLibrary(assets);
    const categorySamples: Array<{
      modelId: VehicleModelId;
      category: VehicleFleetCategory;
      expectedMechanism: 'handlebar' | 'steering_wheel' | 'tiller';
      expectSteeringWheel: boolean;
      expectHandlebar: boolean;
    }> = [
      { modelId: 'honda_activa', category: 'scooter', expectedMechanism: 'handlebar', expectSteeringWheel: false, expectHandlebar: true },
      { modelId: 'royal_enfield', category: 'motorcycle', expectedMechanism: 'handlebar', expectSteeringWheel: false, expectHandlebar: true },
      { modelId: 'auto_rickshaw', category: 'auto_rickshaw', expectedMechanism: 'tiller', expectSteeringWheel: false, expectHandlebar: true },
      { modelId: 'maruti_swift', category: 'car', expectedMechanism: 'steering_wheel', expectSteeringWheel: true, expectHandlebar: false },
      { modelId: 'hyundai_creta', category: 'suv', expectedMechanism: 'steering_wheel', expectSteeringWheel: true, expectHandlebar: false },
      { modelId: 'delivery_van', category: 'delivery', expectedMechanism: 'steering_wheel', expectSteeringWheel: true, expectHandlebar: false },
      { modelId: 'goods_truck', category: 'truck', expectedMechanism: 'steering_wheel', expectSteeringWheel: true, expectHandlebar: false },
      { modelId: 'ksrtc_bus', category: 'bus', expectedMechanism: 'steering_wheel', expectSteeringWheel: true, expectHandlebar: false },
    ];

    for (const sample of categorySamples) {
      const profile = VEHICLE_PHYSICS_PROFILES[sample.modelId];
      assert.equal(profile.category, sample.category);
      assert.equal(profile.steeringMechanism, sample.expectedMechanism);

      const lod = createVehicleModelLOD(sample.modelId, mats, { withDriver: false });
      assert.equal(lod.userData.steeringMechanism, sample.expectedMechanism);
      assert.ok(Array.isArray(lod.userData.wheels) && lod.userData.wheels.length >= 2);

      const lod0 = lod.levels[0].object;
      assert.ok(
        lod0.children.length >= 4 && lod0.children.length <= 16,
        `${sample.modelId} LOD0 children (${lod0.children.length}) must stay in [4, 16]`,
      );

      if (sample.expectSteeringWheel) {
        const sw = lod.userData.steeringWheelGroup as THREE.Object3D;
        assert.ok(
          sw instanceof THREE.Object3D,
          `${sample.modelId} should expose steeringWheelGroup`,
        );
        lod.updateMatrixWorld(true);
        const swWorldPos = new THREE.Vector3().setFromMatrixPosition(sw.matrixWorld);
        assert.ok(
          swWorldPos.x < 0,
          `${sample.modelId} steering wheel should be on RHD -X driver side (got x=${swWorldPos.x.toFixed(3)})`,
        );
      } else {
        assert.equal(lod.userData.steeringWheelGroup ?? null, null);
      }

      if (sample.expectHandlebar) {
        assert.ok(
          lod.userData.handlebarGroup instanceof THREE.Object3D,
          `${sample.modelId} should expose pivoting handlebarGroup`,
        );
      } else {
        assert.equal(lod.userData.handlebarGroup ?? null, null);
      }
    }

    assets.disposeAll();
  });
});

test('VehicleManager syncs steering wheel Z-rotation, handlebar Y-rotation without double-steering frontWheel, and 2-wheeler vs 3/4-wheeler lean/roll', () => {
  withMockCanvasDocument(() => {
    const assets = new AssetManager();
    const mats = new MaterialLibrary(assets);
    const vm = new VehicleManager();
    const env = {
      colliders: [],
      groundHeightFn: () => 0.16,
      trafficVehicles: [],
      pedestrians: [],
    };

    // 1. Motorcycle: handlebar pivots around Y, bodyGroup leans into turn, frontWheel inside handlebarGroup is NOT double-rotated
    const bikeRes = vm.spawnOwnedVehicleNearPlayer(
      'royal_enfield',
      0x7c2d12,
      { x: 24, z: 0, heading: 0 },
      mats,
      [],
      [],
      () => 0.16,
    );
    assert.ok(bikeRes.ok && bikeRes.entity);
    const bike = bikeRes.entity;
    (vm as unknown as { drivingVehicleId: string; transitionMode: string }).drivingVehicleId = bike.id;
    (vm as unknown as { drivingVehicleId: string; transitionMode: string }).transitionMode = 'driving';

    for (let i = 0; i < 60; i++) {
      vm.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0.9, handbrake: false }, env);
    }
    const bikeHud = vm.getActiveHudState();
    assert.ok(Math.abs(bike.controller.steerAngleRad) > 0.05, 'Bike handlebar should turn');
    assert.equal(
      bike.handlebarGroup?.rotation.y,
      bike.controller.steerAngleRad,
      'Bike handlebarGroup.rotation.y must track steerAngleRad',
    );
    assert.ok(
      Math.abs((bikeHud?.handlebarAngleRad ?? 0) - bike.controller.steerAngleRad) < 1e-3,
      'HUD handlebarAngleRad must match steered fork angle',
    );
    assert.equal(
      bike.frontWheels[0]?.rotation.y ?? 0,
      0,
      'Front wheel parented inside handlebarGroup must keep local Y rotation 0 (no double steer)',
    );
    assert.ok(
      Math.abs(bike.controller.leanAngleRad) > 0.05 &&
        Math.abs((bike.bodyGroup?.rotation.z ?? 0) - bike.controller.leanAngleRad) < 1e-4,
      'Motorcycle bodyGroup must lean into turns',
    );

    // 2. Auto Rickshaw: tiller turns, maxLeanAngleRad is 0 (3-wheel stability)
    const vmAuto = new VehicleManager();
    const autoRes = vmAuto.spawnOwnedVehicleNearPlayer(
      'auto_rickshaw',
      0xfacc15,
      { x: 34, z: 0, heading: 0 },
      mats,
      [],
      [],
      () => 0.16,
    );
    assert.ok(autoRes.ok && autoRes.entity);
    const auto = autoRes.entity;
    (vmAuto as unknown as { drivingVehicleId: string; transitionMode: string }).drivingVehicleId = auto.id;
    (vmAuto as unknown as { drivingVehicleId: string; transitionMode: string }).transitionMode = 'driving';
    for (let i = 0; i < 60; i++) {
      vmAuto.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: -0.9, handbrake: false }, env);
    }
    assert.equal(auto.controller.leanAngleRad, 0, 'Auto rickshaw keeps upright 3-wheel lean stability');
    assert.ok(auto.controller.steerAngleRad > 0.05, 'Left turn steers tiller handle positively around +Y');
    assert.equal(auto.handlebarGroup?.rotation.y, auto.controller.steerAngleRad);
    assert.ok(auto.controller.profile.minTurnRadiusMeters < 3.0, 'Auto rickshaw keeps tight turning radius');

    // 3. Car: RHD steering wheel rotates clockwise on right turn, front wheels steer negatively around Y
    const vmCar = new VehicleManager();
    const carRes = vmCar.spawnOwnedVehicleNearPlayer(
      'maruti_swift',
      0x2563eb,
      { x: 24, z: 0, heading: 0 },
      mats,
      [],
      [],
      () => 0.16,
    );
    assert.ok(carRes.ok && carRes.entity);
    const car = carRes.entity;
    (vmCar as unknown as { drivingVehicleId: string; transitionMode: string }).drivingVehicleId = car.id;
    (vmCar as unknown as { drivingVehicleId: string; transitionMode: string }).transitionMode = 'driving';

    for (let i = 0; i < 45; i++) {
      vmCar.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0.85, handbrake: false }, env);
    }
    const rightWheelZ = car.steeringWheelGroup?.rotation.z ?? 0;
    assert.ok(rightWheelZ > 0.5, `Right turn should rotate RHD steering wheel clockwise (+Z), got ${rightWheelZ}`);
    assert.ok(car.frontWheels[0].rotation.y < -0.05, 'Right turn should steer front wheels right (-Y)');

    const hud = vmCar.getActiveHudState();
    assert.equal(hud?.steeringMechanism, 'steering_wheel');
    assert.equal(typeof hud?.steeringWheelAngleRad, 'number');
    assert.ok((hud?.rpmNormalized ?? 0) > 0.15);

    assets.disposeAll();
  });
});

test('Vehicle categories differentiate handling: bus/truck have larger turn radius and slower steering response than cars and bikes', () => {
  const bike = VEHICLE_PHYSICS_PROFILES.honda_activa;
  const auto = VEHICLE_PHYSICS_PROFILES.auto_rickshaw;
  const car = VEHICLE_PHYSICS_PROFILES.maruti_swift;
  const truck = VEHICLE_PHYSICS_PROFILES.goods_truck;
  const bus = VEHICLE_PHYSICS_PROFILES.ksrtc_bus;

  assert.ok(auto.minTurnRadiusMeters < car.minTurnRadiusMeters);
  assert.ok(car.minTurnRadiusMeters < truck.minTurnRadiusMeters);
  assert.ok(truck.minTurnRadiusMeters < bus.minTurnRadiusMeters);
  assert.ok(bus.steeringResponseRate < car.steeringResponseRate);
  assert.ok(car.steeringResponseRate < bike.steeringResponseRate);
  assert.ok(bus.brakeForceMps2 < car.brakeForceMps2);
});

test('Configurable speed mode switches cleanly between Realistic cap and Arcade up to 400 km/h with sub-stepped collision safety', () => {
  const env = createFlatEnv();
  // x=34 is Kannur Rd / Palayam Ave (asphalt corridor from z=-290 to +270)
  const car = new VehicleController('maruti_swift', { x: 34, y: 0.16, z: 0, heading: 0 });

  // 1. Realistic mode stays within authentic ~90 km/h limit on Kannur Rd asphalt corridor
  for (let i = 0; i < 480; i++) {
    car.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0, handbrake: false }, env, true);
    if (car.z > 80) car.z = -80;
  }
  const realState = car.getState();
  assert.equal(realState.surface, 'asphalt');
  assert.ok(
    realState.speedKmh <= Math.round(car.profile.maxForwardSpeedMps * 3.6) + 2,
    `Realistic cap expected <= 92 km/h, got ${realState.speedKmh}`,
  );
  assert.equal(realState.maxSpeedKmh, Math.round(car.profile.maxForwardSpeedMps * 3.6));

  // 2. Custom Arcade speed limit (220 km/h)
  car.setSpeedConfig({ speedMode: 'arcade', maxSpeedKmh: 220 });
  for (let i = 0; i < 600; i++) {
    car.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0, handbrake: false }, env, true);
    if (car.z > 80) car.z = -80;
  }
  const midCapState = car.getState();
  assert.ok(
    midCapState.speedKmh >= 205 && midCapState.speedKmh <= 222,
    `Expected ~220 km/h, got ${midCapState.speedKmh}`,
  );
  assert.equal(midCapState.maxSpeedKmh, 220);

  // 3. Full 400 km/h Arcade unlock and synchronized speedometer readout
  car.setSpeedConfig({ speedMode: 'arcade', maxSpeedKmh: 400 });
  for (let i = 0; i < 1200; i++) {
    car.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0, handbrake: false }, env, true);
    if (car.z > 80) car.z = -80;
  }
  const maxArcadeState = car.getState();
  assert.equal(maxArcadeState.maxSpeedKmh, 400);
  assert.ok(
    maxArcadeState.speedKmh >= 390 && maxArcadeState.speedKmh <= 400,
    `Expected 390-400 km/h, got ${maxArcadeState.speedKmh}`,
  );
  assert.equal(maxArcadeState.speedKmh, Math.round(Math.abs(maxArcadeState.forwardSpeedMps) * 3.6));

  // 4. High-speed collision substepping prevents tunneling through a barrier wall at ~400 km/h
  const wallX = 34;
  const wallZ = 50;
  const racer = new VehicleController('maruti_swift', { x: wallX, y: 0.16, z: wallZ - 6, heading: 0 });
  racer.setSpeedConfig({ speedMode: 'arcade', maxSpeedKmh: 400 });
  racer.forwardSpeedMps = 110; // ~396 km/h
  let hitStatic = false;
  const barrierEnv = {
    colliders: [{ minX: wallX - 8, maxX: wallX + 8, minZ: wallZ, maxZ: wallZ + 2, kind: 'wall' as const }],
    groundHeightFn: () => 0.16,
    onCollision: (ev: { kind: string }) => {
      if (ev.kind === 'static') hitStatic = true;
    },
  };
  for (let i = 0; i < 8; i++) {
    racer.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0, handbrake: false }, barrierEnv, true);
  }
  assert.ok(hitStatic, 'High-speed vehicle must collide with barrier instead of tunneling');
  assert.ok(racer.z < wallZ, `Vehicle must stay in front of barrier (z=${racer.z}, wallZ=${wallZ})`);
});

test('Dedicated brake input stops vehicle without shifting into reverse, while dedicated reverse engages REVERSE gear', () => {
  const env = createFlatEnv();
  const car = new VehicleController('maruti_swift', { x: 24, y: 0.16, z: 0, heading: 0 });

  for (let i = 0; i < 90; i++) {
    car.update(1 / 60, { throttle: 1, brakeReverse: 0, steer: 0, handbrake: false }, env, true);
  }
  assert.ok(car.forwardSpeedMps > 5);

  // Hold dedicated brake-only well past standstill -> must never go negative
  for (let i = 0; i < 180; i++) {
    car.update(1 / 60, { throttle: 0, brakeReverse: 0, brake: 1, steer: 0, handbrake: false }, env, true);
  }
  const brakedState = car.getState();
  assert.equal(brakedState.forwardSpeedMps, 0);
  assert.equal(brakedState.gear, 'BRAKE');

  // Hold dedicated reverse -> immediately shifts to REVERSE and moves backward
  for (let i = 0; i < 60; i++) {
    car.update(1 / 60, { throttle: 0, brakeReverse: 0, reverse: 1, steer: 0, handbrake: false }, env, true);
  }
  const revState = car.getState();
  assert.ok(revState.forwardSpeedMps < -2, `Expected negative speed in reverse, got ${revState.forwardSpeedMps}`);
  assert.equal(revState.gear, 'REVERSE');
});

test('CameraManager adapts distance per vehicle category and scales chase pullback/FOV up to 400 km/h cleanly', () => {
  const inputMgr = new InputManager();
  const camScooter = new CameraManager(16 / 9);
  const camBus = new CameraManager(16 / 9);

  camScooter.setMode('vehicle_chase');
  camBus.setMode('vehicle_chase');
  camScooter.snapToTarget(new THREE.Vector3(0, 0, 0), Math.PI);
  camBus.snapToTarget(new THREE.Vector3(0, 0, 0), Math.PI);

  for (let i = 0; i < 90; i++) {
    const f = inputMgr.consumeFrameState();
    camScooter.update(1 / 60, f, undefined, {
      x: 0,
      y: 0,
      z: 0,
      heading: 0,
      speedMps: 10,
      length: 1.85,
      height: 1.15,
      category: 'scooter',
      steerNorm: 0,
    });
    camBus.update(1 / 60, f, undefined, {
      x: 0,
      y: 0,
      z: 0,
      heading: 0,
      speedMps: 10,
      length: 9.6,
      height: 3.15,
      category: 'bus',
      steerNorm: 0,
    });
  }

  const scooterDist = camScooter.camera.position.length();
  const busDist = camBus.camera.position.length();
  assert.ok(
    busDist > scooterDist + 4,
    `Bus chase cam (${busDist.toFixed(2)}m) should sit substantially farther than scooter (${scooterDist.toFixed(2)}m)`,
  );

  // At 400 km/h (111.1 m/s), chase FOV widens smoothly and recovers to 56 deg on exit
  const baseFov = camScooter.camera.fov;
  for (let i = 0; i < 120; i++) {
    camScooter.update(1 / 60, inputMgr.consumeFrameState(), undefined, {
      x: 0,
      y: 0,
      z: i * 1.5,
      heading: 0,
      speedMps: 111.1,
      length: 3.85,
      height: 1.52,
      category: 'car',
      steerNorm: 0,
    });
  }
  assert.ok(
    camScooter.camera.fov > baseFov + 8,
    `Expected high-speed FOV expansion, got ${camScooter.camera.fov}`,
  );

  camScooter.setMode('free_inspect');
  for (let i = 0; i < 120; i++) {
    camScooter.update(1 / 60, inputMgr.consumeFrameState(), new THREE.Vector3(0, 0, 180), null);
  }
  assert.ok(
    Math.abs(camScooter.camera.fov - 56) < 0.25,
    `FOV should reset cleanly to 56 deg, got ${camScooter.camera.fov}`,
  );
});

test('ArjunAnimator adapts rider posture per scooter, motorcycle, and auto rickshaw and resets cleanly on exit', () => {
  const rig = createArjunCharacterRig();
  const animator = new ArjunAnimator();
  const idleMove: PlayerMoveResult = {
    x: 0,
    y: 0,
    visualY: 0,
    z: 0,
    vx: 0,
    vz: 0,
    verticalVelocity: 0,
    heading: 0,
    turnRate: 0,
    groundSlope: 0,
    speed: 0,
    isMoving: false,
    isSprinting: false,
    isGrounded: true,
    movementGait: 'idle',
    accelerationState: 'idle',
  };

  for (let i = 0; i < 30; i++) {
    animator.update(rig, idleMove, 1 / 60, {
      category: 'motorcycle',
      steerNorm: 0.8,
      leanAngleRad: -0.25,
      speedMps: 22,
      leanForwardRad: 0.26,
    });
  }
  const bikeHipSpread = rig.hipL.rotation.z;
  const bikeHeadLook = rig.headGroup.rotation.y;
  assert.ok(bikeHipSpread > 0.08, 'Motorcycle rider spreads knees around tank');
  assert.ok(Math.abs(bikeHeadLook) > 0.08, 'Motorcycle rider anticipates turn with head rotation');

  for (let i = 0; i < 30; i++) {
    animator.update(rig, idleMove, 1 / 60, {
      category: 'scooter',
      steerNorm: 0,
      leanAngleRad: 0,
      speedMps: 10,
      leanForwardRad: 0.1,
    });
  }
  assert.ok(rig.hipL.rotation.z < bikeHipSpread, 'Scooter knees tuck closer than motorcycle');

  for (let i = 0; i < 45; i++) {
    animator.update(rig, idleMove, 1 / 60, null);
  }
  assert.ok(Math.abs(rig.hipL.rotation.z) < 0.02, 'Hip spread resets to neutral when exiting vehicle');
  rig.dispose();
});

test('InputManager and IndexedDBStorage handle new brake/reverse channels and speed config persistence', async () => {
  const input = new InputManager();
  input.setVehicleVirtualControls({ steer: -0.5, throttle: 0.8, brake: 1, reverse: 0, handbrake: true });
  const frame = input.consumeFrameState();
  assert.equal(frame.vehicle.steer, -0.5);
  assert.equal(frame.vehicle.throttle, 0.8);
  assert.equal(frame.vehicle.brake, 1);
  assert.equal(frame.vehicle.reverse, 0);
  assert.equal(frame.vehicle.handbrake, true);

  input.clearVehicleVirtualControls();
  const cleared = input.consumeFrameState();
  assert.equal(cleared.vehicle.brake, 0);
  assert.equal(cleared.vehicle.reverse, 0);

  const storage = new IndexedDBStorage();
  await storage.initialize();
  const saved = await storage.saveSettings({
    ...createDefaultSettings(),
    vehicleSpeedMode: 'arcade',
    vehicleMaxSpeedKmh: 999,
  });
  assert.equal(saved.vehicleSpeedMode, 'arcade');
  assert.equal(saved.vehicleMaxSpeedKmh, 400);
});

test('HudOverlay and ControlsSettingsPanel render category-specific steering UI, brake/reverse pedals, and 400 km/h speed mode toggle', () => {
  const renderVehicleHud = (
    category: VehicleFleetCategory,
    steeringMechanism: 'handlebar' | 'steering_wheel' | 'tiller',
  ) =>
    renderToStaticMarkup(
      React.createElement(HudOverlay, {
        snapshot: createBaseHudSnapshot({
          vehicle: {
            isDriving: true,
            isEntering: false,
            vehicleId: `v_${category}`,
            modelId: 'maruti_swift',
            displayName: `Test ${category}`,
            category,
            steeringMechanism,
            speedKmh: 245,
            maxSpeedKmh: 400,
            speedMps: 68.1,
            signedSpeedMps: 68.1,
            gear: 'DRIVE',
            rpmNormalized: 0.82,
            steerNorm: 0.35,
            steeringWheelAngleRad: 0.8,
            handlebarAngleRad: -0.2,
            throttleNorm: 1,
            brakeNorm: 0,
            handbrakeActive: false,
            damageHealth: 100,
            damageState: 'undamaged',
            leanAngleRad: 0,
            groundSurface: 'asphalt',
          },
          settings: {
            ...createDefaultSettings(),
            vehicleSpeedMode: 'arcade',
            vehicleMaxSpeedKmh: 400,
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

  const carHtml = renderVehicleHud('car', 'steering_wheel');
  assert.ok(carHtml.includes('data-steering-mechanism="steering_wheel"'));
  assert.ok(carHtml.includes('kl-steering-wheel'));
  assert.ok(carHtml.includes('aria-label="Brake"'));
  assert.ok(carHtml.includes('aria-label="Brake or Reverse"'));
  assert.ok(carHtml.includes('aria-label="Accelerate"'));
  assert.ok(carHtml.includes('aria-label="Handbrake"'));
  assert.ok(carHtml.includes('aria-label="Toggle Speed Mode"'));
  assert.ok(carHtml.includes('245'));
  assert.ok(carHtml.includes('/400'));

  const bikeHtml = renderVehicleHud('motorcycle', 'handlebar');
  assert.ok(bikeHtml.includes('data-steering-mechanism="handlebar"'));
  assert.ok(bikeHtml.includes('kl-handlebar-steer'));

  const autoHtml = renderVehicleHud('auto_rickshaw', 'tiller');
  assert.ok(autoHtml.includes('data-steering-mechanism="tiller"'));
  assert.ok(autoHtml.includes('kl-handlebar-bar--tiller'));

  const settingsHtml = renderToStaticMarkup(
    React.createElement(ControlsSettingsPanel, {
      settings: {
        ...createDefaultSettings(),
        vehicleSpeedMode: 'arcade',
        vehicleMaxSpeedKmh: 400,
      },
      onUpdateSettings: () => {},
    }),
  );
  assert.ok(settingsHtml.includes('Vehicle Speed &amp; Handling'));
  assert.ok(settingsHtml.includes('Arcade (Up to 400 km/h)'));
  assert.ok(settingsHtml.includes('Top Speed Limit'));
});
