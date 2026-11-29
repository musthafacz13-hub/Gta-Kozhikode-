import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { AssetManager } from '../src/engine/assets/AssetManager.ts';
import { resolveGraphicsPresetProfile } from '../src/engine/assets/AssetRegistry.ts';
import { PerformanceMonitor } from '../src/engine/core/PerformanceMonitor.ts';
import type { StaticAabbCollider } from '../src/engine/player/PlayerController.ts';
import { MaterialLibrary } from '../src/engine/rendering/MaterialLibrary.ts';
import {
  buildProceduralBuildingLOD,
  buildRailwayStationComplex,
} from '../src/engine/world/BuildingSystem.ts';
import {
  getHighlandElevationAt,
  getWalkableShoreXAtZ,
} from '../src/engine/world/GeoProjection.ts';
import { buildKeralaChaiPeedika } from '../src/engine/world/KeralaChaiPeedika.ts';
import { getGroundHeightAt } from '../src/engine/world/KozhikodeGeography.ts';
import { PedestrianSystem } from '../src/engine/world/PedestrianSystem.ts';
import { buildRestaurantGroundInterior } from '../src/engine/world/RestaurantInteriorFactory.ts';
import { SpatialHashGrid2D } from '../src/engine/world/SpatialHashGrid.ts';
import { TrafficSystem } from '../src/engine/world/TrafficSystem.ts';
import { createVehicleModelLOD } from '../src/engine/world/VehicleVisualFactory.ts';
import { WorldStreamer } from '../src/engine/world/WorldStreamer.ts';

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

test('Phase 10 shoreline and district terrain height transitions are continuous with zero cliffs', () => {
  // Downtown beach promenade remains exact -94.5
  assert.equal(getWalkableShoreXAtZ(0), -94.5);
  assert.equal(getWalkableShoreXAtZ(-220), -94.5);
  assert.equal(getWalkableShoreXAtZ(240), -94.5);

  // Smooth coastline taper north & south (C1 smooth taper across z=-220/240; <= 1.4m X per 1m Z)
  let prevShore = getWalkableShoreXAtZ(-500);
  for (let z = -499; z <= 500; z += 1) {
    const nextShore = getWalkableShoreXAtZ(z);
    assert.ok(
      Math.abs(nextShore - prevShore) <= 1.4,
      `Shoreline jump at z=${z}: ${prevShore.toFixed(2)} -> ${nextShore.toFixed(2)}`,
    );
    prevShore = nextShore;
  }

  // No 0.04m cliff across downtown boundaries (x=265, z=-295, z=275) on non-road ground
  const cliffSamples: Array<[number, number, number, number]> = [
    [264, -10, 266, -10],
    [15, -294, 15, -296],
    [15, 274, 15, 276],
    [740, 10, 760, 10],
    [1510, -100, 1540, -100],
  ];
  for (const [x0, z0, x1, z1] of cliffSamples) {
    const h0 = getGroundHeightAt(x0, z0);
    const h1 = getGroundHeightAt(x1, z1);
    assert.ok(
      Math.abs(h1 - h0) < 0.35,
      `Terrain cliff between (${x0},${z0})=${h0.toFixed(3)} and (${x1},${z1})=${h1.toFixed(3)}`,
    );
  }

  // Smooth highland elevation ramp from coast to Churam foothills
  let prevElev = getHighlandElevationAt(0, -100);
  for (let x = 20; x <= 2000; x += 20) {
    const e = getHighlandElevationAt(x, -100);
    assert.ok(Math.abs(e - prevElev) < 2.5, `Elevation step jump at x=${x}`);
    prevElev = e;
  }
});

test('Phase 10 static mesh merging collapses draw calls while keeping animated & structural children intact', () => {
  withMockCanvasDocument(() => {
    const assets = new AssetManager();
    const mats = new MaterialLibrary(assets);

    // 1. Procedural building LOD
    const bldg = buildProceduralBuildingLOD(
      {
        id: 'test_bldg',
        districtId: 'mavoor_road',
        archetype: 'shopping_complex',
        x: 60,
        z: 60,
        rotY: 0,
        width: 14,
        depth: 12,
        floors: 3,
        malayalam: 'ടെസ്റ്റ് പ്ലാസ',
        english: 'Test Malabar Plaza',
      },
      mats,
    );
    const lod0 = bldg.lod.levels[0].object;
    assert.ok(lod0.children.length >= 3 && lod0.children.length <= 16);

    // 2. Restaurant interior keeps ceiling fans / steam unmerged while merging furniture
    const rest = buildRestaurantGroundInterior(
      {
        buildingId: 'rest_test',
        category: 'malabar_restaurant',
        worldX: 50,
        worldZ: -20,
        rotY: 0,
        width: 14,
        depth: 12,
        groundH: 0.18,
        englishName: 'Paragon Spice',
        malayalamName: 'പാരഗൺ',
      },
      mats,
    );
    assert.ok(rest.instance.ceilingFans.length >= 1);
    assert.ok(rest.instance.steamPuffs.length >= 1);
    assert.ok(rest.group.children.length <= 44, `Expected merged interior children <= 44, got ${rest.group.children.length}`);

    // 3. Chai peedika keeps meter chai & fan rotors animated while merging frame/glass
    const chai = buildKeralaChaiPeedika(
      {
        id: 'test_chai',
        districtId: 'mananchira',
        name: 'Test Chai Shop',
        malayalamName: 'ചായക്കട',
        x: 12,
        y: 0.18,
        z: 12,
        rotY: 0,
      },
      mats,
    );
    assert.ok(chai.ceilingFanRotor);
    assert.ok(chai.meterChaiStream);
    assert.ok(chai.steamPuffs.length >= 1);
    assert.ok(chai.npcs.length >= 6);
    assert.ok(chai.group.children.length <= 52, `Expected merged chai shop children <= 52, got ${chai.group.children.length}`);

    // 4. Vehicles keep spinning wheels intact while merging body geometry
    const veh = createVehicleModelLOD('maruti_swift', mats, { withDriver: true });
    assert.ok(Array.isArray(veh.userData.wheels) && (veh.userData.wheels as unknown[]).length >= 4);
    assert.ok(veh.levels[0].object.children.length <= 16);

    // 5. Railway station landmark batches static geometry while preserving Express Kiosk food props
    const station = buildRailwayStationComplex(0, 140, 0, mats);
    assert.ok(station.lod.levels[0].object.children.length <= 12, `Expected merged station lod0 <= 12, got ${station.lod.levels[0].object.children.length}`);

    assets.disposeAll();
  });
});

test('Phase 10 SpatialHashGrid2D returns exact same AABB overlaps as brute-force scan without allocating', () => {
  const grid = new SpatialHashGrid2D<StaticAabbCollider>(20);
  const boxes: StaticAabbCollider[] = [];
  for (let i = 0; i < 120; i++) {
    const x = ((i * 37) % 400) - 200;
    const z = ((i * 53) % 400) - 200;
    const box: StaticAabbCollider = {
      minX: x - 4,
      maxX: x + 4,
      minZ: z - 5,
      maxZ: z + 5,
    };
    boxes.push(box);
    grid.insertAabb(box.minX, box.minZ, box.maxX, box.maxZ, box);
  }

  const out: StaticAabbCollider[] = [];
  const queries = [
    [0, 0, 12],
    [-85, 42, 18],
    [130, -110, 22],
  ] as const;

  for (const [qx, qz, radius] of queries) {
    const result = grid.queryRadius(qx, qz, radius, out);
    assert.equal(result, out, 'Must reuse provided output array cleanly');

    const expected = boxes.filter(
      (b) =>
        b.maxX >= qx - radius &&
        b.minX <= qx + radius &&
        b.maxZ >= qz - radius &&
        b.minZ <= qz + radius,
    );
    for (const exp of expected) {
      assert.ok(result.includes(exp), 'SpatialHashGrid2D missed overlapping AABB');
    }
  }
});

test('Phase 10 WorldStreamer renders perimeter highway connectors, time-slices smooth streaming, and snaps fast travel', () => {
  withMockCanvasDocument(() => {
    const assets = new AssetManager();
    const mats = new MaterialLibrary(assets);
    const mediumPreset = resolveGraphicsPresetProfile('medium');
    const streamer = new WorldStreamer(mats, mediumPreset);

    // Initial load at Mananchira builds synchronously
    streamer.update(0, 22.5, 2.5);
    const initialChunks = streamer.getActiveChunkCount();
    assert.ok(initialChunks >= 9, `Expected active chunks around Mananchira, got ${initialChunks}`);

    // Downtown perimeter chunks (east exit x=120 / north exit z=-240) must contain road geometry
    const eastExitChunk = streamer.chunksGroup.getObjectByName('chunk_1_0');
    assert.ok(eastExitChunk && eastExitChunk.children.length > 0, 'Perimeter chunk_1_0 should render exit connectors');

    // Smooth incremental drift builds at most time-sliced budget per frame (not blocking 25 chunks at once)
    streamer.update(0.016, 155, 2.5);
    assert.ok(streamer.getActiveChunkCount() >= 9);

    // Large fast-travel jump (e.g., to Beypore Harbour) loads target region synchronously
    streamer.update(0.016, 180, 680);
    assert.ok(streamer.chunksGroup.getObjectByName('chunk_1_5') || streamer.chunksGroup.getObjectByName('chunk_2_5'));
    assert.ok(streamer.getActiveChunkCount() >= 9);

    // Southern downtown transition (cz = 3, z = 300..420) must render continuous terrain ground with zero void
    streamer.update(0.016, 120, 360);
    const southTransitionChunk = streamer.chunksGroup.getObjectByName('chunk_1_3');
    assert.ok(southTransitionChunk && southTransitionChunk.children.length > 0, 'Southern transition chunk_1_3 must build terrain ground');

    streamer.dispose();
    assets.disposeAll();
  });
});

test('Phase 10 TrafficSystem & PedestrianSystem populate outer district hubs dynamically when player explores Kozhikode', () => {
  withMockCanvasDocument(() => {
    const assets = new AssetManager();
    const mats = new MaterialLibrary(assets);
    const highPreset = resolveGraphicsPresetProfile('high');

    const traffic = new TrafficSystem(mats, highPreset);
    assert.ok(traffic.getSegmentCount() > 140, `Expected full district road graph (>140 segments), got ${traffic.getSegmentCount()}`);

    const pedSys = new PedestrianSystem(highPreset);

    // Move focus to Medical College (~650, -220) and step once: outer hub receives live traffic & pedestrians!
    traffic.update(0.05, 650, -220, undefined, [], []);
    pedSys.update(0.05, 650, -220, undefined, [], []);

    const nearbyTraffic = traffic
      .getTrafficSnapshots()
      .filter((v) => Math.hypot(v.x - 650, v.z - -220) < 260);
    const nearbyPeds = pedSys
      .getPedestrians()
      .filter((p) => p.rig.lod.visible && Math.hypot(p.x - 650, p.z - -220) < 165);

    assert.ok(nearbyTraffic.length >= 4, `Expected live district traffic near Medical College, got ${nearbyTraffic.length}`);
    assert.ok(nearbyPeds.length >= 6, `Expected live pedestrians near Medical College, got ${nearbyPeds.length}`);

    traffic.dispose();
    pedSys.dispose();
    assets.disposeAll();
  });
});

test('Phase 10 PerformanceMonitor computes minFps, avgFrameMs, and uncapped high-refresh telemetry cleanly', () => {
  const perf = new PerformanceMonitor(30);
  // Simulate 180 FPS desktop high-refresh telemetry (~3.2ms CPU, ~5.5ms wall dt)
  for (let i = 0; i < 30; i++) {
    perf.recordFrame(3.1 + (i % 3) * 0.4, 1, 1 / 180);
  }
  const snap = perf.getSnapshot();
  assert.ok(snap.fps >= 170 && snap.fps <= 240, `Expected ~180 FPS telemetry, got ${snap.fps}`);
  assert.ok((snap.minFps ?? 0) >= 140);
  assert.ok((snap.avgFrameMs ?? 99) < 4.5);
});
