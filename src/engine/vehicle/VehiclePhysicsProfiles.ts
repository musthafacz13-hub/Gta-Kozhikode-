import type { VehicleAudioKind } from '../audio/AudioTypes.ts';
import type { VehicleSteeringMechanism } from '../types.ts';
import {
  VEHICLE_BLUEPRINT_META,
  type VehicleFleetCategory,
  type VehicleModelId,
} from '../world/VehicleVisualFactory.ts';

export interface VehiclePhysicsProfile {
  modelId: VehicleModelId;
  displayName: string;
  category: VehicleFleetCategory;
  steeringMechanism: VehicleSteeringMechanism;
  audioKind: VehicleAudioKind;
  length: number;
  width: number;
  height: number;
  wheelRadius: number;

  // Longitudinal & Braking Performance
  maxForwardSpeedMps: number;
  maxReverseSpeedMps: number;
  accelerationMps2: number;
  reverseAccelMps2: number;
  brakeForceMps2: number;
  handbrakeForceMps2: number;
  coastingDrag: number;
  rollingResistance: number;

  // Mass, Geometry & Turning Dynamics
  massKg: number;
  wheelbaseMeters: number;
  minTurnRadiusMeters: number;
  maxSteerAngleRad: number;
  steeringWheelRatio: number; // visual wheel rotation multiplier relative to steerNorm
  steeringResponseRate: number;
  steeringReturnRate: number;
  highSpeedSteerDamping: number;

  // Tires, Surface & Chassis Suspension
  tireGrip: number;
  handbrakeSlipFactor: number;
  offroadSpeedFactor: number;
  offroadDragFactor: number;
  centerOfGravityY: number;
  suspensionPitchFactor: number;
  suspensionRollFactor: number;
  suspensionHeaveFactor: number;
  maxLeanAngleRad: number;

  // Entry / Seating / Driver Geometry
  isEnclosed: boolean;
  driverDoorLocalX: number;
  driverDoorLocalZ: number;
  driverSeatOffset: { x: number; y: number; z: number };
  riderLeanForwardRad: number;
}

function resolveSteeringMechanism(category: VehicleFleetCategory): VehicleSteeringMechanism {
  if (category === 'scooter' || category === 'motorcycle') return 'handlebar';
  if (category === 'auto_rickshaw') return 'tiller';
  return 'steering_wheel';
}

function resolveDefaultWheelRatio(category: VehicleFleetCategory): number {
  switch (category) {
    case 'bus':
    case 'truck':
      return 3.15; // multi-turn heavy steering wheel (~180 deg visual)
    case 'delivery':
      return 2.75;
    case 'suv':
    case 'car':
      return 2.35; // ~135 deg responsive automotive wheel lock
    default:
      return 1.0; // direct 1:1 handlebar/tiller
  }
}

function resolveDefaultHeaveFactor(category: VehicleFleetCategory): number {
  switch (category) {
    case 'bus':
    case 'truck':
      return 0.038;
    case 'suv':
      return 0.032;
    case 'auto_rickshaw':
      return 0.028;
    case 'car':
    case 'delivery':
      return 0.024;
    case 'motorcycle':
    case 'scooter':
      return 0.02;
  }
}

function buildProfile(
  modelId: VehicleModelId,
  overrides: Omit<
    VehiclePhysicsProfile,
    | 'modelId'
    | 'displayName'
    | 'category'
    | 'steeringMechanism'
    | 'steeringWheelRatio'
    | 'suspensionHeaveFactor'
    | 'audioKind'
    | 'length'
    | 'width'
    | 'height'
    | 'wheelRadius'
  > & {
    steeringMechanism?: VehicleSteeringMechanism;
    steeringWheelRatio?: number;
    suspensionHeaveFactor?: number;
  },
): VehiclePhysicsProfile {
  const meta = VEHICLE_BLUEPRINT_META[modelId];
  return {
    modelId,
    displayName: meta.displayName,
    category: meta.category,
    steeringMechanism: overrides.steeringMechanism ?? resolveSteeringMechanism(meta.category),
    steeringWheelRatio: overrides.steeringWheelRatio ?? resolveDefaultWheelRatio(meta.category),
    suspensionHeaveFactor: overrides.suspensionHeaveFactor ?? resolveDefaultHeaveFactor(meta.category),
    audioKind: meta.audioKind,
    length: meta.length,
    width: meta.width,
    height: meta.height,
    wheelRadius: meta.wheelRadius,
    ...overrides,
  };
}

export const VEHICLE_PHYSICS_PROFILES: Record<VehicleModelId, VehiclePhysicsProfile> = {
  maruti_swift: buildProfile('maruti_swift', {
    maxForwardSpeedMps: 25.0,
    maxReverseSpeedMps: 6.8,
    accelerationMps2: 5.4,
    reverseAccelMps2: 3.4,
    brakeForceMps2: 12.5,
    handbrakeForceMps2: 15.0,
    coastingDrag: 0.012,
    rollingResistance: 0.35,
    massKg: 935,
    wheelbaseMeters: 2.45,
    minTurnRadiusMeters: 4.8,
    maxSteerAngleRad: 0.56,
    steeringResponseRate: 7.2,
    steeringReturnRate: 9.0,
    highSpeedSteerDamping: 0.42,
    tireGrip: 11.5,
    handbrakeSlipFactor: 0.28,
    offroadSpeedFactor: 0.65,
    offroadDragFactor: 1.9,
    centerOfGravityY: 0.46,
    suspensionPitchFactor: 0.022,
    suspensionRollFactor: 0.045,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.92,
    driverDoorLocalZ: 0.15,
    driverSeatOffset: { x: -0.36, y: 0.48, z: 0.1 },
    riderLeanForwardRad: 0,
  }),
  maruti_alto: buildProfile('maruti_alto', {
    maxForwardSpeedMps: 21.0,
    maxReverseSpeedMps: 5.8,
    accelerationMps2: 4.3,
    reverseAccelMps2: 2.9,
    brakeForceMps2: 11.2,
    handbrakeForceMps2: 13.8,
    coastingDrag: 0.014,
    rollingResistance: 0.36,
    massKg: 760,
    wheelbaseMeters: 2.36,
    minTurnRadiusMeters: 4.5,
    maxSteerAngleRad: 0.58,
    steeringResponseRate: 7.6,
    steeringReturnRate: 9.2,
    highSpeedSteerDamping: 0.44,
    tireGrip: 10.6,
    handbrakeSlipFactor: 0.3,
    offroadSpeedFactor: 0.62,
    offroadDragFactor: 1.95,
    centerOfGravityY: 0.45,
    suspensionPitchFactor: 0.025,
    suspensionRollFactor: 0.052,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.84,
    driverDoorLocalZ: 0.1,
    driverSeatOffset: { x: -0.32, y: 0.45, z: 0.08 },
    riderLeanForwardRad: 0,
  }),
  maruti_baleno: buildProfile('maruti_baleno', {
    maxForwardSpeedMps: 25.8,
    maxReverseSpeedMps: 7.0,
    accelerationMps2: 5.5,
    reverseAccelMps2: 3.5,
    brakeForceMps2: 12.8,
    handbrakeForceMps2: 15.4,
    coastingDrag: 0.011,
    rollingResistance: 0.34,
    massKg: 985,
    wheelbaseMeters: 2.52,
    minTurnRadiusMeters: 4.9,
    maxSteerAngleRad: 0.55,
    steeringResponseRate: 7.0,
    steeringReturnRate: 8.8,
    highSpeedSteerDamping: 0.4,
    tireGrip: 11.8,
    handbrakeSlipFactor: 0.28,
    offroadSpeedFactor: 0.64,
    offroadDragFactor: 1.88,
    centerOfGravityY: 0.45,
    suspensionPitchFactor: 0.02,
    suspensionRollFactor: 0.042,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.94,
    driverDoorLocalZ: 0.15,
    driverSeatOffset: { x: -0.36, y: 0.47, z: 0.1 },
    riderLeanForwardRad: 0,
  }),
  maruti_wagonr: buildProfile('maruti_wagonr', {
    maxForwardSpeedMps: 22.0,
    maxReverseSpeedMps: 6.0,
    accelerationMps2: 4.6,
    reverseAccelMps2: 3.0,
    brakeForceMps2: 11.4,
    handbrakeForceMps2: 14.0,
    coastingDrag: 0.015,
    rollingResistance: 0.36,
    massKg: 845,
    wheelbaseMeters: 2.44,
    minTurnRadiusMeters: 4.7,
    maxSteerAngleRad: 0.56,
    steeringResponseRate: 7.1,
    steeringReturnRate: 8.8,
    highSpeedSteerDamping: 0.45,
    tireGrip: 10.4,
    handbrakeSlipFactor: 0.32,
    offroadSpeedFactor: 0.64,
    offroadDragFactor: 1.9,
    centerOfGravityY: 0.56,
    suspensionPitchFactor: 0.028,
    suspensionRollFactor: 0.062,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.88,
    driverDoorLocalZ: 0.12,
    driverSeatOffset: { x: -0.34, y: 0.54, z: 0.08 },
    riderLeanForwardRad: 0,
  }),
  hyundai_i20: buildProfile('hyundai_i20', {
    maxForwardSpeedMps: 26.2,
    maxReverseSpeedMps: 7.1,
    accelerationMps2: 5.7,
    reverseAccelMps2: 3.5,
    brakeForceMps2: 13.0,
    handbrakeForceMps2: 15.6,
    coastingDrag: 0.011,
    rollingResistance: 0.34,
    massKg: 1050,
    wheelbaseMeters: 2.58,
    minTurnRadiusMeters: 5.1,
    maxSteerAngleRad: 0.55,
    steeringResponseRate: 7.0,
    steeringReturnRate: 8.8,
    highSpeedSteerDamping: 0.39,
    tireGrip: 12.0,
    handbrakeSlipFactor: 0.27,
    offroadSpeedFactor: 0.64,
    offroadDragFactor: 1.88,
    centerOfGravityY: 0.45,
    suspensionPitchFactor: 0.02,
    suspensionRollFactor: 0.04,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.94,
    driverDoorLocalZ: 0.15,
    driverSeatOffset: { x: -0.36, y: 0.47, z: 0.1 },
    riderLeanForwardRad: 0,
  }),
  hyundai_creta: buildProfile('hyundai_creta', {
    maxForwardSpeedMps: 27.5,
    maxReverseSpeedMps: 7.2,
    accelerationMps2: 5.8,
    reverseAccelMps2: 3.6,
    brakeForceMps2: 12.8,
    handbrakeForceMps2: 15.2,
    coastingDrag: 0.013,
    rollingResistance: 0.38,
    massKg: 1320,
    wheelbaseMeters: 2.61,
    minTurnRadiusMeters: 5.3,
    maxSteerAngleRad: 0.53,
    steeringResponseRate: 6.4,
    steeringReturnRate: 8.2,
    highSpeedSteerDamping: 0.42,
    tireGrip: 11.4,
    handbrakeSlipFactor: 0.32,
    offroadSpeedFactor: 0.82,
    offroadDragFactor: 1.45,
    centerOfGravityY: 0.62,
    suspensionPitchFactor: 0.028,
    suspensionRollFactor: 0.058,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.98,
    driverDoorLocalZ: 0.22,
    driverSeatOffset: { x: -0.38, y: 0.64, z: 0.12 },
    riderLeanForwardRad: 0,
  }),
  tata_nexon: buildProfile('tata_nexon', {
    maxForwardSpeedMps: 26.5,
    maxReverseSpeedMps: 7.0,
    accelerationMps2: 5.5,
    reverseAccelMps2: 3.4,
    brakeForceMps2: 12.6,
    handbrakeForceMps2: 15.0,
    coastingDrag: 0.013,
    rollingResistance: 0.38,
    massKg: 1260,
    wheelbaseMeters: 2.5,
    minTurnRadiusMeters: 5.1,
    maxSteerAngleRad: 0.54,
    steeringResponseRate: 6.6,
    steeringReturnRate: 8.4,
    highSpeedSteerDamping: 0.41,
    tireGrip: 11.5,
    handbrakeSlipFactor: 0.31,
    offroadSpeedFactor: 0.8,
    offroadDragFactor: 1.48,
    centerOfGravityY: 0.6,
    suspensionPitchFactor: 0.026,
    suspensionRollFactor: 0.055,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.98,
    driverDoorLocalZ: 0.18,
    driverSeatOffset: { x: -0.38, y: 0.62, z: 0.1 },
    riderLeanForwardRad: 0,
  }),
  suzuki_access_125: buildProfile('suzuki_access_125', {
    maxForwardSpeedMps: 18.5,
    maxReverseSpeedMps: 2.0,
    accelerationMps2: 5.8,
    reverseAccelMps2: 1.6,
    brakeForceMps2: 13.2,
    handbrakeForceMps2: 14.5,
    coastingDrag: 0.018,
    rollingResistance: 0.42,
    massKg: 108,
    wheelbaseMeters: 1.26,
    minTurnRadiusMeters: 1.9,
    maxSteerAngleRad: 0.68,
    steeringResponseRate: 10.5,
    steeringReturnRate: 12.5,
    highSpeedSteerDamping: 0.48,
    tireGrip: 13.5,
    handbrakeSlipFactor: 0.42,
    offroadSpeedFactor: 0.68,
    offroadDragFactor: 1.75,
    centerOfGravityY: 0.42,
    suspensionPitchFactor: 0.035,
    suspensionRollFactor: 0,
    maxLeanAngleRad: 0.31,
    isEnclosed: false,
    driverDoorLocalX: -0.58,
    driverDoorLocalZ: -0.1,
    driverSeatOffset: { x: 0, y: 0.78, z: -0.22 },
    riderLeanForwardRad: 0.12,
  }),
  honda_activa: buildProfile('honda_activa', {
    maxForwardSpeedMps: 18.0,
    maxReverseSpeedMps: 2.0,
    accelerationMps2: 5.6,
    reverseAccelMps2: 1.6,
    brakeForceMps2: 13.0,
    handbrakeForceMps2: 14.2,
    coastingDrag: 0.018,
    rollingResistance: 0.42,
    massKg: 110,
    wheelbaseMeters: 1.26,
    minTurnRadiusMeters: 1.9,
    maxSteerAngleRad: 0.68,
    steeringResponseRate: 10.4,
    steeringReturnRate: 12.4,
    highSpeedSteerDamping: 0.48,
    tireGrip: 13.4,
    handbrakeSlipFactor: 0.42,
    offroadSpeedFactor: 0.68,
    offroadDragFactor: 1.75,
    centerOfGravityY: 0.42,
    suspensionPitchFactor: 0.034,
    suspensionRollFactor: 0,
    maxLeanAngleRad: 0.3,
    isEnclosed: false,
    driverDoorLocalX: -0.58,
    driverDoorLocalZ: -0.1,
    driverSeatOffset: { x: 0, y: 0.78, z: -0.22 },
    riderLeanForwardRad: 0.12,
  }),
  hero_commuter: buildProfile('hero_commuter', {
    maxForwardSpeedMps: 21.5,
    maxReverseSpeedMps: 2.2,
    accelerationMps2: 6.2,
    reverseAccelMps2: 1.7,
    brakeForceMps2: 13.6,
    handbrakeForceMps2: 15.0,
    coastingDrag: 0.016,
    rollingResistance: 0.38,
    massKg: 128,
    wheelbaseMeters: 1.28,
    minTurnRadiusMeters: 2.1,
    maxSteerAngleRad: 0.64,
    steeringResponseRate: 9.8,
    steeringReturnRate: 11.8,
    highSpeedSteerDamping: 0.48,
    tireGrip: 13.8,
    handbrakeSlipFactor: 0.4,
    offroadSpeedFactor: 0.75,
    offroadDragFactor: 1.6,
    centerOfGravityY: 0.46,
    suspensionPitchFactor: 0.036,
    suspensionRollFactor: 0,
    maxLeanAngleRad: 0.36,
    isEnclosed: false,
    driverDoorLocalX: -0.62,
    driverDoorLocalZ: -0.1,
    driverSeatOffset: { x: 0, y: 0.8, z: -0.24 },
    riderLeanForwardRad: 0.15,
  }),
  yamaha_fz: buildProfile('yamaha_fz', {
    maxForwardSpeedMps: 26.8,
    maxReverseSpeedMps: 2.3,
    accelerationMps2: 7.4,
    reverseAccelMps2: 1.8,
    brakeForceMps2: 14.5,
    handbrakeForceMps2: 16.0,
    coastingDrag: 0.014,
    rollingResistance: 0.35,
    massKg: 138,
    wheelbaseMeters: 1.33,
    minTurnRadiusMeters: 2.25,
    maxSteerAngleRad: 0.62,
    steeringResponseRate: 9.6,
    steeringReturnRate: 11.5,
    highSpeedSteerDamping: 0.5,
    tireGrip: 14.2,
    handbrakeSlipFactor: 0.38,
    offroadSpeedFactor: 0.72,
    offroadDragFactor: 1.65,
    centerOfGravityY: 0.47,
    suspensionPitchFactor: 0.038,
    suspensionRollFactor: 0,
    maxLeanAngleRad: 0.44,
    isEnclosed: false,
    driverDoorLocalX: -0.64,
    driverDoorLocalZ: -0.12,
    driverSeatOffset: { x: 0, y: 0.8, z: -0.24 },
    riderLeanForwardRad: 0.28,
  }),
  royal_enfield: buildProfile('royal_enfield', {
    maxForwardSpeedMps: 24.5,
    maxReverseSpeedMps: 2.2,
    accelerationMps2: 6.4,
    reverseAccelMps2: 1.7,
    brakeForceMps2: 13.4,
    handbrakeForceMps2: 15.0,
    coastingDrag: 0.015,
    rollingResistance: 0.38,
    massKg: 195,
    wheelbaseMeters: 1.39,
    minTurnRadiusMeters: 2.45,
    maxSteerAngleRad: 0.6,
    steeringResponseRate: 8.8,
    steeringReturnRate: 10.6,
    highSpeedSteerDamping: 0.46,
    tireGrip: 13.4,
    handbrakeSlipFactor: 0.4,
    offroadSpeedFactor: 0.78,
    offroadDragFactor: 1.52,
    centerOfGravityY: 0.46,
    suspensionPitchFactor: 0.032,
    suspensionRollFactor: 0,
    maxLeanAngleRad: 0.38,
    isEnclosed: false,
    driverDoorLocalX: -0.65,
    driverDoorLocalZ: -0.14,
    driverSeatOffset: { x: 0, y: 0.8, z: -0.24 },
    riderLeanForwardRad: 0.14,
  }),
  auto_rickshaw: buildProfile('auto_rickshaw', {
    maxForwardSpeedMps: 15.8,
    maxReverseSpeedMps: 4.4,
    accelerationMps2: 4.5,
    reverseAccelMps2: 2.6,
    brakeForceMps2: 10.6,
    handbrakeForceMps2: 12.8,
    coastingDrag: 0.02,
    rollingResistance: 0.44,
    massKg: 385,
    wheelbaseMeters: 1.95,
    minTurnRadiusMeters: 2.35,
    maxSteerAngleRad: 0.76,
    steeringResponseRate: 9.4,
    steeringReturnRate: 11.2,
    highSpeedSteerDamping: 0.5,
    tireGrip: 11.4,
    handbrakeSlipFactor: 0.36,
    offroadSpeedFactor: 0.68,
    offroadDragFactor: 1.78,
    centerOfGravityY: 0.56,
    suspensionPitchFactor: 0.032,
    suspensionRollFactor: 0.092,
    maxLeanAngleRad: 0.0,
    isEnclosed: false,
    driverDoorLocalX: -0.82,
    driverDoorLocalZ: 0.4,
    driverSeatOffset: { x: 0, y: 0.64, z: 0.42 },
    riderLeanForwardRad: 0.08,
  }),
  delivery_van: buildProfile('delivery_van', {
    maxForwardSpeedMps: 19.2,
    maxReverseSpeedMps: 5.0,
    accelerationMps2: 3.6,
    reverseAccelMps2: 2.4,
    brakeForceMps2: 9.8,
    handbrakeForceMps2: 12.0,
    coastingDrag: 0.017,
    rollingResistance: 0.42,
    massKg: 2150,
    wheelbaseMeters: 2.85,
    minTurnRadiusMeters: 5.8,
    maxSteerAngleRad: 0.5,
    steeringResponseRate: 5.6,
    steeringReturnRate: 7.4,
    highSpeedSteerDamping: 0.38,
    tireGrip: 9.8,
    handbrakeSlipFactor: 0.42,
    offroadSpeedFactor: 0.62,
    offroadDragFactor: 1.95,
    centerOfGravityY: 0.78,
    suspensionPitchFactor: 0.024,
    suspensionRollFactor: 0.06,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -0.92,
    driverDoorLocalZ: 1.35,
    driverSeatOffset: { x: -0.38, y: 0.88, z: 1.35 },
    riderLeanForwardRad: 0,
  }),
  goods_truck: buildProfile('goods_truck', {
    maxForwardSpeedMps: 16.5,
    maxReverseSpeedMps: 4.2,
    accelerationMps2: 2.4,
    reverseAccelMps2: 1.8,
    brakeForceMps2: 7.6,
    handbrakeForceMps2: 10.2,
    coastingDrag: 0.022,
    rollingResistance: 0.5,
    massKg: 6800,
    wheelbaseMeters: 4.05,
    minTurnRadiusMeters: 7.8,
    maxSteerAngleRad: 0.46,
    steeringResponseRate: 4.2,
    steeringReturnRate: 6.0,
    highSpeedSteerDamping: 0.35,
    tireGrip: 8.6,
    handbrakeSlipFactor: 0.48,
    offroadSpeedFactor: 0.58,
    offroadDragFactor: 2.15,
    centerOfGravityY: 1.08,
    suspensionPitchFactor: 0.018,
    suspensionRollFactor: 0.048,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -1.16,
    driverDoorLocalZ: 2.1,
    driverSeatOffset: { x: -0.52, y: 1.25, z: 2.1 },
    riderLeanForwardRad: 0,
  }),
  ksrtc_bus: buildProfile('ksrtc_bus', {
    maxForwardSpeedMps: 18.2,
    maxReverseSpeedMps: 4.5,
    accelerationMps2: 2.5,
    reverseAccelMps2: 1.8,
    brakeForceMps2: 7.8,
    handbrakeForceMps2: 10.6,
    coastingDrag: 0.022,
    rollingResistance: 0.52,
    massKg: 9800,
    wheelbaseMeters: 5.5,
    minTurnRadiusMeters: 9.2,
    maxSteerAngleRad: 0.44,
    steeringResponseRate: 3.8,
    steeringReturnRate: 5.4,
    highSpeedSteerDamping: 0.32,
    tireGrip: 8.4,
    handbrakeSlipFactor: 0.52,
    offroadSpeedFactor: 0.52,
    offroadDragFactor: 2.3,
    centerOfGravityY: 1.22,
    suspensionPitchFactor: 0.016,
    suspensionRollFactor: 0.042,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -1.32,
    driverDoorLocalZ: 3.2,
    driverSeatOffset: { x: -0.62, y: 1.22, z: 3.4 },
    riderLeanForwardRad: 0,
  }),
  kerala_private_bus: buildProfile('kerala_private_bus', {
    maxForwardSpeedMps: 19.5,
    maxReverseSpeedMps: 4.8,
    accelerationMps2: 2.8,
    reverseAccelMps2: 1.9,
    brakeForceMps2: 8.2,
    handbrakeForceMps2: 11.0,
    coastingDrag: 0.021,
    rollingResistance: 0.5,
    massKg: 8900,
    wheelbaseMeters: 5.1,
    minTurnRadiusMeters: 8.6,
    maxSteerAngleRad: 0.46,
    steeringResponseRate: 4.1,
    steeringReturnRate: 5.8,
    highSpeedSteerDamping: 0.34,
    tireGrip: 8.6,
    handbrakeSlipFactor: 0.5,
    offroadSpeedFactor: 0.54,
    offroadDragFactor: 2.25,
    centerOfGravityY: 1.18,
    suspensionPitchFactor: 0.017,
    suspensionRollFactor: 0.046,
    maxLeanAngleRad: 0,
    isEnclosed: true,
    driverDoorLocalX: -1.3,
    driverDoorLocalZ: 2.9,
    driverSeatOffset: { x: -0.6, y: 1.18, z: 3.1 },
    riderLeanForwardRad: 0,
  }),
};

export function getVehiclePhysicsProfile(modelId: VehicleModelId): VehiclePhysicsProfile {
  return VEHICLE_PHYSICS_PROFILES[modelId];
}
