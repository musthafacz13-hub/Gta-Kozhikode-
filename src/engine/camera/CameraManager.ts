import * as THREE from 'three';
import type { InputFrameState } from '../input/InputManager.ts';
import type { StaticAabbCollider } from '../player/PlayerController.ts';
import type { CameraRigMode } from '../types.ts';
import { SpatialHashGrid2D } from '../world/SpatialHashGrid.ts';

import type { VehicleFleetCategory } from '../world/VehicleVisualFactory.ts';

export type ThirdPersonCameraPreset = 'close' | 'standard' | 'wide';

export interface VehicleCameraContext {
  x: number;
  y: number;
  z: number;
  heading: number;
  speedMps: number;
  length: number;
  height: number;
  isReversing?: boolean;
  category?: VehicleFleetCategory;
  steerNorm?: number;
  forwardSpeedMps?: number;
}

interface CameraPresetConfig {
  distance: number;
  pitch: number;
  focusHeight: number;
}

const CAMERA_PRESET_CONFIGS: Record<ThirdPersonCameraPreset, CameraPresetConfig> = {
  close: { distance: 4.1, pitch: 0.22, focusHeight: 1.54 },
  standard: { distance: 6.4, pitch: 0.27, focusHeight: 1.46 },
  wide: { distance: 9.8, pitch: 0.34, focusHeight: 1.4 },
};

const VEHICLE_PRESET_CONFIGS: Record<ThirdPersonCameraPreset, CameraPresetConfig> = {
  close: { distance: 5.4, pitch: 0.22, focusHeight: 1.15 },
  standard: { distance: 7.4, pitch: 0.25, focusHeight: 1.35 },
  wide: { distance: 10.6, pitch: 0.3, focusHeight: 1.65 },
};

const VEHICLE_CATEGORY_CAMERA_TUNING: Record<
  VehicleFleetCategory,
  { distOffset: number; pitchOffset: number; focusLift: number }
> = {
  scooter: { distOffset: -1.65, pitchOffset: -0.02, focusLift: 0.92 },
  motorcycle: { distOffset: -1.55, pitchOffset: -0.02, focusLift: 0.94 },
  auto_rickshaw: { distOffset: -0.95, pitchOffset: 0.0, focusLift: 1.05 },
  car: { distOffset: 0.0, pitchOffset: 0.0, focusLift: 1.0 },
  suv: { distOffset: 0.65, pitchOffset: 0.02, focusLift: 1.18 },
  delivery: { distOffset: 1.45, pitchOffset: 0.03, focusLift: 1.35 },
  truck: { distOffset: 3.1, pitchOffset: 0.05, focusLift: 1.68 },
  bus: { distOffset: 4.8, pitchOffset: 0.07, focusLift: 1.92 },
};

const BASE_CAMERA_FOV_DEG = 56;
const MAX_ARCADE_CAMERA_FOV_DEG = 72;

const _targetOffset = new THREE.Vector3();
const _desiredPos = new THREE.Vector3();

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function intersectRayAabb3D(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  minZ: number,
  maxZ: number,
): number | null {
  let tmin = 0;
  let tmax = 1;

  // X slab
  if (Math.abs(dx) < 1e-8) {
    if (ox < minX || ox > maxX) return null;
  } else {
    let t1 = (minX - ox) / dx;
    let t2 = (maxX - ox) / dx;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  // Y slab
  if (Math.abs(dy) < 1e-8) {
    if (oy < minY || oy > maxY) return null;
  } else {
    let t1 = (minY - oy) / dy;
    let t2 = (maxY - oy) / dy;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  // Z slab
  if (Math.abs(dz) < 1e-8) {
    if (oz < minZ || oz > maxZ) return null;
  } else {
    let t1 = (minZ - oz) / dz;
    let t2 = (maxZ - oz) / dz;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  return tmin >= 0 && tmin <= 1 ? tmin : null;
}

export class CameraManager {
  readonly camera: THREE.PerspectiveCamera;
  private mode: CameraRigMode = 'title_orbit';
  private thirdPersonPreset: ThirdPersonCameraPreset = 'standard';

  private orbitYaw = -Math.PI * 0.35;
  private orbitPitch = 0.24;
  private orbitDistance = 42;
  private collisionDistance = 42;

  private targetYaw = -Math.PI * 0.35;
  private targetPitch = 0.24;
  private targetDistance = 42;
  private manualLookCooldownSec = 0;

  private readonly focusPoint = new THREE.Vector3(8, 2.6, 0);
  private readonly targetFocus = new THREE.Vector3(8, 2.6, 0);

  private colliders: StaticAabbCollider[] = [];
  private readonly colliderGrid = new SpatialHashGrid2D<StaticAabbCollider>(20);
  private readonly rayQueryOut: StaticAabbCollider[] = [];
  private indexedColliderRef: StaticAabbCollider[] | null = null;
  private indexedColliderLen = -1;
  private groundHeightFn: (x: number, z: number) => number = () => 0.0;
  private distanceScale = 1.0;
  private motionSensitivity = 1.0;
  private scenicOverrideActive = false;
  private scenicTargetYaw = Math.PI * 0.5;
  private scenicTargetPitch = 0.11;
  private scenicTargetDistance = 4.2;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(56, Math.max(0.1, aspect), 0.25, 480);
    this.syncCameraImmediate(1);
  }

  setEnvironment(
    colliders: StaticAabbCollider[],
    groundHeightFn: (x: number, z: number) => number,
  ): void {
    this.colliders = colliders;
    this.groundHeightFn = groundHeightFn;
    if (colliders !== this.indexedColliderRef || colliders.length !== this.indexedColliderLen) {
      this.colliderGrid.clear();
      for (let i = 0; i < colliders.length; i++) {
        const box = colliders[i];
        this.colliderGrid.insertAabb(box.minX, box.minZ, box.maxX, box.maxZ, box);
      }
      this.indexedColliderRef = colliders;
      this.indexedColliderLen = colliders.length;
    }
  }

  setDistanceScale(scale: number): void {
    this.distanceScale = THREE.MathUtils.clamp(scale, 0.7, 1.4);
    if (this.mode === 'free_inspect') {
      const cfg = CAMERA_PRESET_CONFIGS[this.thirdPersonPreset];
      this.targetDistance = cfg.distance * this.distanceScale;
    } else if (this.mode === 'vehicle_chase') {
      const cfg = VEHICLE_PRESET_CONFIGS[this.thirdPersonPreset];
      this.targetDistance = cfg.distance * this.distanceScale;
    }
  }

  setMotionSensitivity(scale: number): void {
    this.motionSensitivity = THREE.MathUtils.clamp(scale, 0.3, 1.0);
  }

  setMode(mode: CameraRigMode): void {
    this.mode = mode;
    if (mode === 'title_orbit') {
      this.targetPitch = 0.2;
      this.targetDistance = 44;
      this.collisionDistance = 44;
      this.targetFocus.set(8, 2.8, 0);
    } else if (mode === 'vehicle_chase') {
      const cfg = VEHICLE_PRESET_CONFIGS[this.thirdPersonPreset];
      this.targetPitch = cfg.pitch;
      this.targetDistance = cfg.distance * this.distanceScale;
      this.manualLookCooldownSec = 0;
    } else {
      const cfg = CAMERA_PRESET_CONFIGS[this.thirdPersonPreset];
      this.targetPitch = cfg.pitch;
      this.targetDistance = cfg.distance * this.distanceScale;
    }
  }

  setThirdPersonPreset(preset: ThirdPersonCameraPreset): void {
    this.thirdPersonPreset = preset;
    if (this.mode === 'free_inspect') {
      const cfg = CAMERA_PRESET_CONFIGS[preset];
      this.targetPitch = cfg.pitch;
      this.targetDistance = cfg.distance * this.distanceScale;
    } else if (this.mode === 'vehicle_chase') {
      const cfg = VEHICLE_PRESET_CONFIGS[preset];
      this.targetPitch = cfg.pitch;
      this.targetDistance = cfg.distance * this.distanceScale;
    }
  }

  /**
   * Gently frames a scenic horizon (e.g., sitting on a Kozhikode Beach bench watching sunset)
   * while yielding cleanly whenever the player manually orbits or stands up.
   */
  setScenicTargetOverride(active: boolean, focusHeadingYaw?: number): void {
    this.scenicOverrideActive = active;
    if (active) {
      // Camera sits behind Arjun (cameraYaw = facingHeading + Math.PI looks along facingHeading)
      if (focusHeadingYaw !== undefined) {
        this.scenicTargetYaw = normalizeAngle(focusHeadingYaw + Math.PI);
      } else {
        this.scenicTargetYaw = Math.PI * 0.5; // Looking West (-X) over Arabian Sea
      }
      this.scenicTargetPitch = 0.11;
      this.scenicTargetDistance = 4.35;
    }
  }

  cycleThirdPersonPreset(): ThirdPersonCameraPreset {
    const order: ThirdPersonCameraPreset[] = ['standard', 'wide', 'close'];
    const idx = order.indexOf(this.thirdPersonPreset);
    const next = order[(idx + 1) % order.length];
    this.setThirdPersonPreset(next);
    return next;
  }

  getThirdPersonPreset(): ThirdPersonCameraPreset {
    return this.thirdPersonPreset;
  }

  getMode(): CameraRigMode {
    return this.mode;
  }

  getYaw(): number {
    return this.orbitYaw;
  }

  getFocusState(): { x: number; z: number; yaw: number } {
    return {
      x: this.focusPoint.x,
      z: this.focusPoint.z,
      yaw: this.orbitYaw,
    };
  }

  setAspect(width: number, height: number): void {
    this.camera.aspect = Math.max(0.1, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  getStatePreset(): string {
    return `${this.mode}:${this.thirdPersonPreset}:${this.targetFocus.x.toFixed(1)}:${this.targetFocus.z.toFixed(1)}:${this.targetYaw.toFixed(2)}`;
  }

  snapToTarget(pos: THREE.Vector3, yaw?: number): void {
    const focusH =
      this.mode === 'vehicle_chase'
        ? VEHICLE_PRESET_CONFIGS[this.thirdPersonPreset].focusHeight
        : CAMERA_PRESET_CONFIGS[this.thirdPersonPreset].focusHeight;
    this.focusPoint.set(pos.x, pos.y + focusH, pos.z);
    this.targetFocus.copy(this.focusPoint);
    if (yaw !== undefined) {
      this.orbitYaw = yaw;
      this.targetYaw = yaw;
    }
    this.orbitDistance = this.targetDistance;
    this.collisionDistance = this.targetDistance;
    this.orbitPitch = this.targetPitch;
    this.syncCameraImmediate(1);
  }

  /**
   * Updates camera independently of movement joystick/WASD.
   * Handles smooth target following, vehicle speed-reactive chase framing,
   * touch/mouse look, zoom, and wall/ground collision avoidance.
   */
  update(
    dt: number,
    input: InputFrameState,
    playerPos?: THREE.Vector3,
    vehicleCtx?: VehicleCameraContext | null,
  ): void {
    const safeDt = Math.max(1e-4, dt);
    if (this.mode === 'title_orbit') {
      this.targetYaw += safeDt * 0.085;
      this.targetFocus.set(8, 2.8, 0);
    } else if (this.mode === 'vehicle_chase' && vehicleCtx) {
      const lookScale = 0.65 + 0.35 * this.motionSensitivity;
      const hadLook = Math.abs(input.lookDeltaX) > 0.01 || Math.abs(input.lookDeltaY) > 0.01;
      if (hadLook) {
        this.manualLookCooldownSec = 1.6;
        this.targetYaw -= input.lookDeltaX * 0.0058 * lookScale;
        this.targetPitch = THREE.MathUtils.clamp(
          this.targetPitch + input.lookDeltaY * 0.0046 * lookScale,
          0.06,
          0.88,
        );
      } else {
        this.manualLookCooldownSec = Math.max(0, this.manualLookCooldownSec - safeDt);
      }

      const cfg = VEHICLE_PRESET_CONFIGS[this.thirdPersonPreset];
      const catTune = VEHICLE_CATEGORY_CAMERA_TUNING[vehicleCtx.category ?? 'car'];
      const sizeBoost = Math.max(0, (vehicleCtx.length - 4.0) * 0.52);
      const speedMps = Math.max(0, vehicleCtx.speedMps);
      const speedPullback = Math.min(5.2, Math.pow(speedMps / 24, 0.82) * 1.45);
      const desiredChaseDist = THREE.MathUtils.clamp(
        (cfg.distance + catTune.distOffset + sizeBoost) * this.distanceScale + speedPullback,
        3.4,
        24,
      );
      if (Math.abs(input.zoomDelta) > 0.001) {
        this.targetDistance = THREE.MathUtils.clamp(
          this.targetDistance + input.zoomDelta * 1.4,
          3.4,
          24,
        );
      } else {
        this.targetDistance = THREE.MathUtils.damp(this.targetDistance, desiredChaseDist, 5.5, safeDt);
      }

      // Gently re-align behind vehicle heading with subtle cornering look-ahead without fighting manual look
      const steerLead =
        (vehicleCtx.steerNorm ?? 0) * (vehicleCtx.isReversing ? 0.06 : -0.11);
      const desiredFollowYaw = vehicleCtx.heading + Math.PI + steerLead;
      const desiredFollowPitch = THREE.MathUtils.clamp(cfg.pitch + catTune.pitchOffset, 0.1, 0.7);
      if (this.manualLookCooldownSec <= 0 && speedMps > 0.6) {
        const alignLambda = vehicleCtx.isReversing ? 1.4 : 3.4;
        const deltaYaw = normalizeAngle(desiredFollowYaw - this.targetYaw);
        this.targetYaw += deltaYaw * (1 - Math.exp(-alignLambda * safeDt));
        this.targetPitch = THREE.MathUtils.damp(this.targetPitch, desiredFollowPitch, 2.5, safeDt);
      }

      const vehicleFocusH = Math.max(
        cfg.focusHeight,
        catTune.focusLift,
        vehicleCtx.height * 0.54,
      );
      this.targetFocus.set(vehicleCtx.x, vehicleCtx.y + vehicleFocusH, vehicleCtx.z);

      // Speed-reactive FOV boost up to 400 km/h (111.11 m/s) scaled by motion comfort setting
      const ultraSpeedRatio = THREE.MathUtils.clamp((speedMps - 8) / 103, 0, 1);
      const desiredFov =
        BASE_CAMERA_FOV_DEG +
        ultraSpeedRatio * (MAX_ARCADE_CAMERA_FOV_DEG - BASE_CAMERA_FOV_DEG) * this.motionSensitivity;
      const nextFov = THREE.MathUtils.damp(this.camera.fov, desiredFov, 4.5, safeDt);
      if (Math.abs(nextFov - this.camera.fov) > 0.05) {
        this.camera.fov = nextFov;
        this.camera.updateProjectionMatrix();
      }
    } else {
      const lookScale = 0.65 + 0.35 * this.motionSensitivity;
      const hadLook = Math.abs(input.lookDeltaX) > 0.01 || Math.abs(input.lookDeltaY) > 0.01;
      if (hadLook && this.scenicOverrideActive) {
        this.scenicOverrideActive = false;
      }
      if (this.scenicOverrideActive) {
        const yawDelta = normalizeAngle(this.scenicTargetYaw - this.targetYaw);
        this.targetYaw = normalizeAngle(this.targetYaw + yawDelta * (1 - Math.exp(-3.4 * safeDt)));
        this.targetPitch = THREE.MathUtils.damp(this.targetPitch, this.scenicTargetPitch, 3.2, safeDt);
        this.targetDistance = THREE.MathUtils.damp(
          this.targetDistance,
          this.scenicTargetDistance * this.distanceScale,
          3.2,
          safeDt,
        );
      } else {
        this.targetYaw -= input.lookDeltaX * 0.0058 * lookScale;
        this.targetPitch = THREE.MathUtils.clamp(
          this.targetPitch + input.lookDeltaY * 0.0046 * lookScale,
          -0.08,
          1.06,
        );
        this.targetDistance = THREE.MathUtils.clamp(
          this.targetDistance + input.zoomDelta * 1.4,
          2.9,
          18,
        );
      }

      if (playerPos) {
        const focusH = this.scenicOverrideActive
          ? 1.24
          : CAMERA_PRESET_CONFIGS[this.thirdPersonPreset].focusHeight;
        this.targetFocus.set(playerPos.x, playerPos.y + focusH, playerPos.z);
      }
    }

    if (this.mode !== 'vehicle_chase' && Math.abs(this.camera.fov - BASE_CAMERA_FOV_DEG) > 0.05) {
      const nextFov = THREE.MathUtils.damp(this.camera.fov, BASE_CAMERA_FOV_DEG, 6, safeDt);
      this.camera.fov = Math.abs(nextFov - BASE_CAMERA_FOV_DEG) <= 0.05 ? BASE_CAMERA_FOV_DEG : nextFov;
      this.camera.updateProjectionMatrix();
    }

    const dampLambda = 6.5 + 4.5 * this.motionSensitivity;
    const yawDiff = normalizeAngle(this.targetYaw - this.orbitYaw);
    this.orbitYaw = normalizeAngle(this.orbitYaw + yawDiff * (1 - Math.exp(-dampLambda * safeDt)));
    this.orbitPitch = THREE.MathUtils.damp(this.orbitPitch, this.targetPitch, dampLambda, safeDt);
    this.orbitDistance = THREE.MathUtils.damp(this.orbitDistance, this.targetDistance, dampLambda, safeDt);
    this.focusPoint.x = THREE.MathUtils.damp(this.focusPoint.x, this.targetFocus.x, 14, safeDt);
    this.focusPoint.y = THREE.MathUtils.damp(this.focusPoint.y, this.targetFocus.y, 14, safeDt);
    this.focusPoint.z = THREE.MathUtils.damp(this.focusPoint.z, this.targetFocus.z, 14, safeDt);

    this.syncCameraImmediate(safeDt);
  }

  private computeSafeDistance(desiredDist: number): number {
    if ((this.mode !== 'free_inspect' && this.mode !== 'vehicle_chase') || this.colliders.length === 0) {
      return desiredDist;
    }

    const horiz = Math.cos(this.orbitPitch) * desiredDist;
    const vert = Math.sin(this.orbitPitch) * desiredDist;
    const dx = Math.sin(this.orbitYaw) * horiz;
    const dy = vert;
    const dz = Math.cos(this.orbitYaw) * horiz;

    const fx = this.focusPoint.x;
    const fy = this.focusPoint.y;
    const fz = this.focusPoint.z;

    let minHitT = 1.0;
    const pad = 0.35;
    const candidates =
      this.colliders.length > 16
        ? this.colliderGrid.queryRadius(fx, fz, desiredDist + 1.5, this.rayQueryOut)
        : this.colliders;

    for (let i = 0; i < candidates.length; i++) {
      const box = candidates[i];
      // Quick broad-phase rejection outside camera arm reach
      if (
        fx + desiredDist + 1 < box.minX ||
        fx - desiredDist - 1 > box.maxX ||
        fz + desiredDist + 1 < box.minZ ||
        fz - desiredDist - 1 > box.maxZ
      ) {
        continue;
      }
      const boxTopY = box.maxY ?? (box.kind === 'wall' ? 1.55 : box.kind === 'vehicle' ? 1.85 : 7.5);
      const t = intersectRayAabb3D(
        fx,
        fy,
        fz,
        dx,
        dy,
        dz,
        box.minX - pad,
        box.maxX + pad,
        -0.5,
        boxTopY + 0.18,
        box.minZ - pad,
        box.maxZ + pad,
      );
      if (t !== null && t < minHitT) {
        minHitT = t;
      }
    }

    if (minHitT < 1.0) {
      return Math.max(1.25, desiredDist * minHitT - 0.15);
    }
    return desiredDist;
  }

  private syncCameraImmediate(dt: number): void {
    const safeTargetDist = this.computeSafeDistance(this.orbitDistance);
    if (safeTargetDist < this.collisionDistance) {
      // Pull camera in rapidly so it never passes inside a wall or building
      this.collisionDistance =
        dt >= 1 ? safeTargetDist : THREE.MathUtils.damp(this.collisionDistance, safeTargetDist, 24, dt);
    } else {
      // Recover outward smoothly once obstacle clears
      this.collisionDistance =
        dt >= 1 ? safeTargetDist : THREE.MathUtils.damp(this.collisionDistance, safeTargetDist, 7.5, dt);
    }

    const activeDist =
      this.mode === 'free_inspect' || this.mode === 'vehicle_chase'
        ? this.collisionDistance
        : this.orbitDistance;
    const horiz = Math.cos(this.orbitPitch) * activeDist;
    const vert = Math.sin(this.orbitPitch) * activeDist;

    _targetOffset.set(
      Math.sin(this.orbitYaw) * horiz,
      vert,
      Math.cos(this.orbitYaw) * horiz,
    );
    _desiredPos.copy(this.focusPoint).add(_targetOffset);

    // Prevent camera from clipping below terrain, slopes, or sidewalks
    const camGroundY = this.groundHeightFn(_desiredPos.x, _desiredPos.z);
    const midGroundY = this.groundHeightFn(
      (this.focusPoint.x + _desiredPos.x) * 0.5,
      (this.focusPoint.z + _desiredPos.z) * 0.5,
    );
    const minCamY = Math.max(0.62, Math.max(camGroundY, midGroundY) + 0.58);
    if (_desiredPos.y < minCamY) {
      _desiredPos.y = minCamY;
    }

    this.camera.position.copy(_desiredPos);
    this.camera.lookAt(this.focusPoint);
  }
}
