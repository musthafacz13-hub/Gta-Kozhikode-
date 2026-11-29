import * as THREE from 'three';
import type { VehicleAudioKind } from '../audio/AudioTypes.ts';
import type { MaterialLibrary } from '../rendering/MaterialLibrary.ts';
import { mergeGroupStaticMeshes } from './MeshMergeUtils.ts';

export type VehicleModelId =
  | 'maruti_swift'
  | 'maruti_alto'
  | 'maruti_baleno'
  | 'maruti_wagonr'
  | 'hyundai_i20'
  | 'hyundai_creta'
  | 'tata_nexon'
  | 'suzuki_access_125'
  | 'honda_activa'
  | 'hero_commuter'
  | 'yamaha_fz'
  | 'royal_enfield'
  | 'ksrtc_bus'
  | 'kerala_private_bus'
  | 'auto_rickshaw'
  | 'delivery_van'
  | 'goods_truck';

export type VehicleFleetCategory =
  | 'car'
  | 'suv'
  | 'scooter'
  | 'motorcycle'
  | 'auto_rickshaw'
  | 'bus'
  | 'delivery'
  | 'truck';

export interface VehicleBlueprintMeta {
  modelId: VehicleModelId;
  displayName: string;
  category: VehicleFleetCategory;
  length: number;
  width: number;
  height: number;
  wheelRadius: number;
  cruiseSpeedMps: number;
  maxSpeedMps: number;
  accelMps2: number;
  brakeMps2: number;
  audioKind: VehicleAudioKind;
  defaultColors: number[];
  drivableHookEligible: boolean;
}

export const VEHICLE_BLUEPRINT_META: Record<VehicleModelId, VehicleBlueprintMeta> = {
  maruti_swift: {
    modelId: 'maruti_swift',
    displayName: 'Maruti Suzuki Swift',
    category: 'car',
    length: 3.84,
    width: 1.74,
    height: 1.53,
    wheelRadius: 0.31,
    cruiseSpeedMps: 10.5,
    maxSpeedMps: 17.5,
    accelMps2: 4.2,
    brakeMps2: 7.5,
    audioKind: 'car',
    defaultColors: [0xdc2626, 0xf8fafc, 0x2563eb, 0x94a3b8],
    drivableHookEligible: true,
  },
  maruti_alto: {
    modelId: 'maruti_alto',
    displayName: 'Maruti Suzuki Alto',
    category: 'car',
    length: 3.45,
    width: 1.52,
    height: 1.48,
    wheelRadius: 0.28,
    cruiseSpeedMps: 9.2,
    maxSpeedMps: 15.0,
    accelMps2: 3.5,
    brakeMps2: 6.8,
    audioKind: 'car',
    defaultColors: [0xf1f5f9, 0xcbd5e1, 0x0284c7, 0xb91c1c],
    drivableHookEligible: true,
  },
  maruti_baleno: {
    modelId: 'maruti_baleno',
    displayName: 'Maruti Suzuki Baleno',
    category: 'car',
    length: 3.99,
    width: 1.76,
    height: 1.5,
    wheelRadius: 0.32,
    cruiseSpeedMps: 10.8,
    maxSpeedMps: 18.0,
    accelMps2: 4.3,
    brakeMps2: 7.6,
    audioKind: 'car',
    defaultColors: [0x1e3a8a, 0xe2e8f0, 0x475569, 0x991b1b],
    drivableHookEligible: true,
  },
  maruti_wagonr: {
    modelId: 'maruti_wagonr',
    displayName: 'Maruti Suzuki WagonR',
    category: 'car',
    length: 3.65,
    width: 1.62,
    height: 1.68,
    wheelRadius: 0.29,
    cruiseSpeedMps: 9.4,
    maxSpeedMps: 15.5,
    accelMps2: 3.6,
    brakeMps2: 6.9,
    audioKind: 'car',
    defaultColors: [0xf8fafc, 0x94a3b8, 0x78350f, 0x0369a1],
    drivableHookEligible: true,
  },
  hyundai_i20: {
    modelId: 'hyundai_i20',
    displayName: 'Hyundai i20',
    category: 'car',
    length: 3.98,
    width: 1.77,
    height: 1.51,
    wheelRadius: 0.32,
    cruiseSpeedMps: 10.8,
    maxSpeedMps: 18.2,
    accelMps2: 4.4,
    brakeMps2: 7.8,
    audioKind: 'car',
    defaultColors: [0xb91c1c, 0xf8fafc, 0x1e293b, 0x64748b],
    drivableHookEligible: true,
  },
  hyundai_creta: {
    modelId: 'hyundai_creta',
    displayName: 'Hyundai Creta',
    category: 'suv',
    length: 4.3,
    width: 1.8,
    height: 1.66,
    wheelRadius: 0.36,
    cruiseSpeedMps: 11.2,
    maxSpeedMps: 19.0,
    accelMps2: 4.5,
    brakeMps2: 7.6,
    audioKind: 'car',
    defaultColors: [0xf8fafc, 0x0f172a, 0x334155, 0x991b1b],
    drivableHookEligible: true,
  },
  tata_nexon: {
    modelId: 'tata_nexon',
    displayName: 'Tata Nexon',
    category: 'suv',
    length: 4.02,
    width: 1.81,
    height: 1.62,
    wheelRadius: 0.35,
    cruiseSpeedMps: 10.8,
    maxSpeedMps: 18.4,
    accelMps2: 4.3,
    brakeMps2: 7.5,
    audioKind: 'car',
    defaultColors: [0x0f766e, 0xf8fafc, 0x1d4ed8, 0x475569],
    drivableHookEligible: true,
  },
  suzuki_access_125: {
    modelId: 'suzuki_access_125',
    displayName: 'Suzuki Access 125',
    category: 'scooter',
    length: 1.84,
    width: 0.68,
    height: 1.12,
    wheelRadius: 0.21,
    cruiseSpeedMps: 8.8,
    maxSpeedMps: 14.5,
    accelMps2: 4.8,
    brakeMps2: 7.8,
    audioKind: 'scooter',
    defaultColors: [0x0f766e, 0xf8fafc, 0x1e3a8a, 0x94a3b8],
    drivableHookEligible: true,
  },
  honda_activa: {
    modelId: 'honda_activa',
    displayName: 'Honda Activa',
    category: 'scooter',
    length: 1.82,
    width: 0.7,
    height: 1.12,
    wheelRadius: 0.21,
    cruiseSpeedMps: 8.6,
    maxSpeedMps: 14.0,
    accelMps2: 4.6,
    brakeMps2: 7.6,
    audioKind: 'scooter',
    defaultColors: [0xe2e8f0, 0x1e293b, 0x991b1b, 0x0369a1],
    drivableHookEligible: true,
  },
  hero_commuter: {
    modelId: 'hero_commuter',
    displayName: 'Hero Commuter Motorcycle',
    category: 'motorcycle',
    length: 1.98,
    width: 0.72,
    height: 1.08,
    wheelRadius: 0.25,
    cruiseSpeedMps: 9.8,
    maxSpeedMps: 16.5,
    accelMps2: 5.0,
    brakeMps2: 8.0,
    audioKind: 'motorcycle',
    defaultColors: [0x111827, 0xb91c1c, 0x1e40af],
    drivableHookEligible: true,
  },
  yamaha_fz: {
    modelId: 'yamaha_fz',
    displayName: 'Yamaha Sports Motorcycle',
    category: 'motorcycle',
    length: 2.02,
    width: 0.78,
    height: 1.08,
    wheelRadius: 0.26,
    cruiseSpeedMps: 11.2,
    maxSpeedMps: 19.5,
    accelMps2: 5.8,
    brakeMps2: 8.5,
    audioKind: 'motorcycle',
    defaultColors: [0x1d4ed8, 0x0f172a, 0xdc2626],
    drivableHookEligible: true,
  },
  royal_enfield: {
    modelId: 'royal_enfield',
    displayName: 'Royal Enfield Classic',
    category: 'motorcycle',
    length: 2.12,
    width: 0.8,
    height: 1.12,
    wheelRadius: 0.27,
    cruiseSpeedMps: 10.2,
    maxSpeedMps: 18.0,
    accelMps2: 5.2,
    brakeMps2: 7.9,
    audioKind: 'motorcycle',
    defaultColors: [0x18181b, 0x14532d, 0x7f1d1d, 0x78350f],
    drivableHookEligible: true,
  },
  ksrtc_bus: {
    modelId: 'ksrtc_bus',
    displayName: 'KSRTC Kerala Bus',
    category: 'bus',
    length: 9.2,
    width: 2.48,
    height: 3.1,
    wheelRadius: 0.46,
    cruiseSpeedMps: 8.4,
    maxSpeedMps: 13.5,
    accelMps2: 2.2,
    brakeMps2: 5.5,
    audioKind: 'ksrtc_bus',
    defaultColors: [0xb91c1c],
    drivableHookEligible: true,
  },
  kerala_private_bus: {
    modelId: 'kerala_private_bus',
    displayName: 'Kerala Private City Bus',
    category: 'bus',
    length: 8.6,
    width: 2.45,
    height: 3.05,
    wheelRadius: 0.45,
    cruiseSpeedMps: 9.0,
    maxSpeedMps: 14.5,
    accelMps2: 2.4,
    brakeMps2: 5.8,
    audioKind: 'private_bus',
    defaultColors: [0x0369a1, 0x047857, 0x9d174d],
    drivableHookEligible: true,
  },
  auto_rickshaw: {
    modelId: 'auto_rickshaw',
    displayName: 'KL-11 Auto-Rickshaw',
    category: 'auto_rickshaw',
    length: 2.6,
    width: 1.34,
    height: 1.72,
    wheelRadius: 0.24,
    cruiseSpeedMps: 8.2,
    maxSpeedMps: 12.8,
    accelMps2: 3.4,
    brakeMps2: 6.5,
    audioKind: 'auto_rickshaw',
    defaultColors: [0xf59e0b],
    drivableHookEligible: true,
  },
  delivery_van: {
    modelId: 'delivery_van',
    displayName: 'Malabar Delivery Van',
    category: 'delivery',
    length: 4.45,
    width: 1.68,
    height: 2.25,
    wheelRadius: 0.32,
    cruiseSpeedMps: 8.5,
    maxSpeedMps: 14.0,
    accelMps2: 3.0,
    brakeMps2: 6.0,
    audioKind: 'car',
    defaultColors: [0xf8fafc, 0x1d4ed8],
    drivableHookEligible: true,
  },
  goods_truck: {
    modelId: 'goods_truck',
    displayName: 'Kerala Goods Carrier Lorry',
    category: 'truck',
    length: 6.4,
    width: 2.26,
    height: 2.75,
    wheelRadius: 0.42,
    cruiseSpeedMps: 7.6,
    maxSpeedMps: 12.5,
    accelMps2: 2.1,
    brakeMps2: 5.0,
    audioKind: 'truck',
    defaultColors: [0xd97706, 0x1d4ed8, 0x15803d],
    drivableHookEligible: true,
  },
};

export const ALL_VEHICLE_MODEL_IDS = Object.keys(VEHICLE_BLUEPRINT_META) as VehicleModelId[];

const sharedMaterials = {
  tireMat: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.88, metalness: 0.05 }),
  rimMat: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.88 }),
  chromeMat: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.92 }),
  blackTrimMat: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.65, metalness: 0.15 }),
  darkChassisMat: new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.72, metalness: 0.25 }),
  glassMat: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.28 }),
  clearGlassMat: new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.4,
    depthWrite: false,
  }),
  tailLampMat: new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.65 }),
  yellowTaxiMat: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.24, metalness: 0.22 }),
  canopyMat: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }),
  ksrtcRedMat: new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.26, metalness: 0.24 }),
  ksrtcYellowMat: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 }),
  creamMat: new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.32, metalness: 0.08 }),
  saddleBrownMat: new THREE.MeshStandardMaterial({ color: 0x5c3317, roughness: 0.72 }),
  riderShirtMat: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 }),
  riderSkinMat: new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.72 }),
  helmetMat: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.3 }),
  deliveryOrangeMat: new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45, metalness: 0.08 }),
  deliveryAmberTrimMat: new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.32, metalness: 0.15 }),
};

const bodyPaintCache = new Map<number, THREE.MeshStandardMaterial>();
function getBodyPaintMat(colorHex: number): THREE.MeshStandardMaterial {
  let mat = bodyPaintCache.get(colorHex);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.24,
      metalness: 0.38,
    });
    bodyPaintCache.set(colorHex, mat);
  }
  return mat;
}

const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
const unitCylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
const steeringRimGeo = new THREE.TorusGeometry(1, 0.13, 6, 16);
unitBoxGeo.userData.shared = true;
unitCylGeo.userData.shared = true;
steeringRimGeo.userData.shared = true;

function addPart(
  parent: THREE.Object3D,
  mat: THREE.Material,
  sx: number,
  sy: number,
  sz: number,
  px: number,
  py: number,
  pz: number,
  rotX = 0,
  rotY = 0,
  rotZ = 0,
  castShadow = true,
): THREE.Mesh {
  const mesh = new THREE.Mesh(unitBoxGeo, mat);
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(px, py, pz);
  if (rotX || rotY || rotZ) mesh.rotation.set(rotX, rotY, rotZ);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addCylPart(
  parent: THREE.Object3D,
  mat: THREE.Material,
  radius: number,
  len: number,
  px: number,
  py: number,
  pz: number,
  rotX = 0,
  rotY = 0,
  rotZ = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(unitCylGeo, mat);
  mesh.scale.set(radius * 2, len, radius * 2);
  mesh.position.set(px, py, pz);
  if (rotX || rotY || rotZ) mesh.rotation.set(rotX, rotY, rotZ);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildSteeringWheel(radius: number, columnTiltRad = -0.34): THREE.Group {
  const column = new THREE.Group();
  column.rotation.x = columnTiltRad;
  column.userData.noMerge = true;

  const wheel = new THREE.Group();
  wheel.name = 'steering_wheel_rotor';
  wheel.userData.noMerge = true;

  const rim = new THREE.Mesh(steeringRimGeo, sharedMaterials.blackTrimMat);
  rim.scale.set(radius, radius, radius);
  rim.castShadow = false;
  wheel.add(rim);

  // Top 12-o'clock center marker for unmistakable visual rotation from chase cam
  addPart(
    wheel,
    sharedMaterials.deliveryAmberTrimMat,
    radius * 0.24,
    radius * 0.28,
    radius * 0.3,
    0,
    radius * 0.96,
    0,
    0,
    0,
    0,
    false,
  );
  // Center hub & 3 spokes
  addCylPart(wheel, sharedMaterials.darkChassisMat, radius * 0.28, radius * 0.22, 0, 0, 0, Math.PI / 2);
  addPart(wheel, sharedMaterials.rimMat, radius * 1.78, radius * 0.16, radius * 0.12, 0, 0, 0, 0, 0, 0, false);
  addPart(wheel, sharedMaterials.rimMat, radius * 0.18, radius * 0.9, radius * 0.12, 0, -radius * 0.45, 0, 0, 0, 0, false);

  column.add(wheel);
  return column;
}

function buildWheel(radius: number, width: number): THREE.Group {
  const wheel = new THREE.Group();
  wheel.rotation.order = 'YXZ';
  wheel.userData.noMerge = true;
  const tire = new THREE.Mesh(unitCylGeo, sharedMaterials.tireMat);
  tire.scale.set(radius * 2, width, radius * 2);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = false;
  const rim = new THREE.Mesh(unitCylGeo, sharedMaterials.rimMat);
  rim.scale.set(radius * 1.14, width + 0.02, radius * 1.14);
  rim.rotation.z = Math.PI / 2;
  wheel.add(tire, rim);
  return wheel;
}

function addSeatedRider(
  parent: THREE.Object3D,
  seatY: number,
  seatZ: number,
  leanForward = 0.14,
): THREE.Group {
  const rider = new THREE.Group();
  rider.name = 'npc_driver';
  rider.position.set(0, seatY, seatZ);
  addPart(rider, sharedMaterials.blackTrimMat, 0.28, 0.38, 0.18, 0, 0.04, 0.14, -0.85, 0, 0, false);
  const torso = addPart(rider, sharedMaterials.riderShirtMat, 0.38, 0.48, 0.22, 0, 0.3, 0.04, leanForward, 0, 0, true);
  void torso;
  // Arms reaching forward to handlebar
  for (const sx of [-0.21, 0.21]) {
    addPart(rider, sharedMaterials.riderShirtMat, 0.09, 0.4, 0.1, sx, 0.34, 0.24, -1.05, 0, 0, false);
  }
  const head = new THREE.Mesh(unitCylGeo, sharedMaterials.helmetMat);
  head.scale.set(0.26, 0.26, 0.26);
  head.position.set(0, 0.66, 0.08 + leanForward * 0.25);
  rider.add(head);
  parent.add(rider);
  return rider;
}

function wrapWithLod(
  detailed: THREE.Object3D,
  proxySize: [number, number, number],
  proxyColor: number,
  lodMidDist = 90,
  wheels: THREE.Object3D[] = [],
  metaExtras?: {
    modelId?: VehicleModelId;
    colorHex?: number;
    frontWheels?: THREE.Object3D[];
    bodyGroup?: THREE.Object3D | null;
    chassisGroup?: THREE.Object3D | null;
    steeringWheelGroup?: THREE.Object3D | null;
    handlebarGroup?: THREE.Object3D | null;
    steeringMechanism?: 'handlebar' | 'steering_wheel' | 'tiller';
    npcDriverGroup?: THREE.Group | null;
    deliveryBoxGroup?: THREE.Group | null;
  },
): THREE.LOD {
  for (let i = 0; i < wheels.length; i++) {
    wheels[i].userData.noMerge = true;
  }
  if (metaExtras?.chassisGroup) {
    metaExtras.chassisGroup.userData.noMerge = true;
  }
  if (metaExtras?.bodyGroup) {
    metaExtras.bodyGroup.userData.noMerge = true;
  }
  if (metaExtras?.steeringWheelGroup) {
    metaExtras.steeringWheelGroup.userData.noMerge = true;
  }
  if (metaExtras?.handlebarGroup) {
    metaExtras.handlebarGroup.userData.noMerge = true;
  }
  if (metaExtras?.npcDriverGroup) {
    metaExtras.npcDriverGroup.userData.noMerge = true;
  }
  if (metaExtras?.deliveryBoxGroup) {
    metaExtras.deliveryBoxGroup.userData.noMerge = true;
  }
  if (detailed instanceof THREE.Group) {
    mergeGroupStaticMeshes(detailed, { namePrefix: 'vehicle' });
  }

  const lod = new THREE.LOD();
  lod.addLevel(detailed, 0);

  const proxy = new THREE.Mesh(unitBoxGeo, getBodyPaintMat(proxyColor));
  proxy.scale.set(proxySize[0], proxySize[1], proxySize[2]);
  proxy.position.y = proxySize[1] * 0.5;
  lod.addLevel(proxy, lodMidDist);
  lod.userData.wheels = wheels;
  lod.userData.frontWheels = metaExtras?.frontWheels ?? [];
  lod.userData.bodyGroup = metaExtras?.bodyGroup ?? metaExtras?.chassisGroup ?? detailed;
  lod.userData.chassisGroup = metaExtras?.chassisGroup ?? metaExtras?.bodyGroup ?? detailed;
  lod.userData.steeringWheelGroup = metaExtras?.steeringWheelGroup ?? null;
  lod.userData.handlebarGroup = metaExtras?.handlebarGroup ?? null;
  lod.userData.steeringMechanism = metaExtras?.steeringMechanism ?? 'steering_wheel';
  lod.userData.modelId = metaExtras?.modelId;
  lod.userData.colorHex = metaExtras?.colorHex ?? proxyColor;
  lod.userData.npcDriverGroup = metaExtras?.npcDriverGroup ?? null;
  lod.userData.deliveryBoxGroup = metaExtras?.deliveryBoxGroup ?? null;
  return lod;
}

function buildHatchbackOrSuv(
  modelId:
    | 'maruti_swift'
    | 'maruti_alto'
    | 'maruti_baleno'
    | 'maruti_wagonr'
    | 'hyundai_i20'
    | 'hyundai_creta'
    | 'tata_nexon',
  mats: MaterialLibrary,
  colorHex: number,
  lodDist: number,
): THREE.LOD {
  const meta = VEHICLE_BLUEPRINT_META[modelId];
  const car = new THREE.Group();
  const chassisGroup = new THREE.Group();
  chassisGroup.userData.noMerge = true;
  car.add(chassisGroup);

  const bodyMat = getBodyPaintMat(colorHex);
  const wheels: THREE.Object3D[] = [];

  const isSuv = modelId === 'hyundai_creta' || modelId === 'tata_nexon';
  const isWagonR = modelId === 'maruti_wagonr';
  const isAlto = modelId === 'maruti_alto';
  const isSwift = modelId === 'maruti_swift';
  const isNexon = modelId === 'tata_nexon';
  const isCreta = modelId === 'hyundai_creta';

  const groundClr = isSuv ? 0.24 : isWagonR ? 0.2 : 0.17;
  const lowerH = isSuv ? 0.64 : isWagonR ? 0.68 : isAlto ? 0.54 : 0.58;
  const greenhouseH = isWagonR ? 0.72 : isSuv ? 0.58 : isAlto ? 0.52 : 0.52;
  const bodyW = meta.width;
  const len = meta.length;

  // Lower body shell + front hood section
  const hoodLen = isWagonR ? len * 0.22 : isAlto ? len * 0.25 : isSwift ? len * 0.28 : len * 0.3;
  const mainLen = len - hoodLen * 0.35;
  addPart(chassisGroup, bodyMat, bodyW, lowerH, mainLen, 0, groundClr + lowerH * 0.5, -hoodLen * 0.18);

  const hoodSlope = isSwift ? 0.14 : isCreta ? 0.05 : isWagonR ? 0.18 : 0.11;
  const hoodHeight = isSuv ? lowerH * 0.88 : isWagonR ? lowerH * 0.8 : lowerH * 0.78;
  addPart(
    chassisGroup,
    bodyMat,
    bodyW * 0.96,
    hoodHeight,
    hoodLen,
    0,
    groundClr + hoodHeight * 0.48,
    len * 0.5 - hoodLen * 0.52,
    hoodSlope,
  );

  // Front & rear bumpers + SUV cladding
  addPart(chassisGroup, sharedMaterials.blackTrimMat, bodyW * 0.99, 0.18, 0.16, 0, groundClr + 0.08, len * 0.5 + 0.01);
  addPart(chassisGroup, sharedMaterials.blackTrimMat, bodyW * 0.99, 0.18, 0.16, 0, groundClr + 0.08, -len * 0.5 - 0.01);
  if (isSuv) {
    for (const sx of [-bodyW * 0.49, bodyW * 0.49]) {
      addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.06, 0.15, len * 0.86, sx, groundClr + 0.07, 0);
    }
    addPart(chassisGroup, sharedMaterials.rimMat, bodyW * 0.55, 0.11, 0.12, 0, groundClr + 0.05, len * 0.5 + 0.05);
  }

  // Distinct radiator grille
  const grilleW = modelId === 'maruti_baleno' || modelId === 'hyundai_i20' ? bodyW * 0.64 : bodyW * 0.52;
  addPart(
    chassisGroup,
    isNexon ? sharedMaterials.chromeMat : sharedMaterials.blackTrimMat,
    grilleW,
    isSuv ? 0.28 : 0.2,
    0.08,
    0,
    groundClr + lowerH * 0.45,
    len * 0.5 + 0.02,
  );

  // Cabin structural pillars, dark interior seats & translucent windows so RHD steering wheel is visible
  const cabLen = isWagonR ? len * 0.64 : isCreta ? len * 0.58 : isSwift ? len * 0.54 : len * 0.56;
  const cabZ = isWagonR ? -0.18 : isSwift ? -0.26 : -0.22;
  const cabW = isWagonR ? bodyW * 0.9 : bodyW * 0.86;
  const sillY = groundClr + lowerH;

  // Interior dashboard + RHD seatback/headrest + side A/C/B pillars
  addPart(chassisGroup, sharedMaterials.darkChassisMat, cabW * 0.9, 0.22, 0.28, 0, sillY + 0.08, cabZ + cabLen * 0.34, 0, 0, 0, false);
  for (const sx of [-cabW * 0.24, cabW * 0.24]) {
    addPart(chassisGroup, sharedMaterials.darkChassisMat, 0.34, greenhouseH * 0.58, 0.12, sx, sillY + 0.24, cabZ - 0.05, 0.14, 0, 0, false);
  }
  for (const px of [-cabW * 0.46, cabW * 0.46]) {
    addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.07, greenhouseH, 0.12, px, sillY + greenhouseH * 0.46, cabZ + cabLen * 0.42, -0.35, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.09, greenhouseH, 0.14, px, sillY + greenhouseH * 0.46, cabZ - cabLen * 0.42, 0.25, 0, 0, false);
  }
  // Translucent cabin glazing shell
  addPart(chassisGroup, sharedMaterials.clearGlassMat, cabW, greenhouseH * 0.94, cabLen, 0, sillY + greenhouseH * 0.46, cabZ, 0, 0, 0, false);

  // Sloped windshield + rear hatch glass wedge
  const wsH = greenhouseH * 0.95;
  addPart(
    chassisGroup,
    sharedMaterials.clearGlassMat,
    cabW * 0.96,
    wsH,
    0.08,
    0,
    sillY + wsH * 0.44,
    cabZ + cabLen * 0.52,
    isWagonR ? -0.34 : -0.58,
    0,
    0,
    false,
  );
  addPart(
    chassisGroup,
    sharedMaterials.clearGlassMat,
    cabW * 0.94,
    wsH * 0.92,
    0.09,
    0,
    sillY + wsH * 0.42,
    cabZ - cabLen * 0.51,
    isNexon ? 0.62 : isCreta ? 0.24 : isWagonR ? 0.16 : 0.48,
    0,
    0,
    false,
  );

  // RHD Steering Wheel Assembly (located on driver right side -X behind dashboard)
  const steeringColumn = buildSteeringWheel(isSuv ? 0.18 : 0.165, -0.32);
  steeringColumn.position.set(isSuv ? -0.38 : -0.35, sillY + 0.24, cabZ + cabLen * 0.25);
  chassisGroup.add(steeringColumn);
  const steeringWheelGroup = steeringColumn.children[0] ?? steeringColumn;

  // Roof cap + model-specific roof features
  const roofMat = isNexon || modelId === 'hyundai_i20' ? sharedMaterials.blackTrimMat : bodyMat;
  addPart(chassisGroup, roofMat, cabW * 0.96, 0.09, cabLen * 0.9, 0, sillY + greenhouseH, cabZ);
  if (isCreta) {
    for (const rx of [-cabW * 0.4, cabW * 0.4]) {
      addPart(chassisGroup, sharedMaterials.rimMat, 0.06, 0.07, cabLen * 0.82, rx, sillY + greenhouseH + 0.07, cabZ, 0, 0, 0, false);
    }
  }
  if (isNexon) {
    for (const sx of [-bodyW * 0.46, bodyW * 0.46]) {
      addPart(chassisGroup, sharedMaterials.chromeMat, 0.04, 0.07, cabLen * 1.05, sx, sillY + 0.02, cabZ, -0.05, 0, 0, false);
    }
  }

  // Headlamps + Taillamps
  for (const hx of [-bodyW * 0.35, bodyW * 0.35]) {
    addPart(chassisGroup, mats.vehicleHeadlampMat, 0.26, 0.13, 0.08, hx, groundClr + lowerH * 0.62, len * 0.5 + 0.02, 0, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.tailLampMat, 0.24, 0.12, 0.08, hx, groundClr + lowerH * 0.66, -len * 0.5 - 0.02, 0, 0, 0, false);
    addPart(chassisGroup, bodyMat, 0.14, 0.1, 0.14, hx * 1.48, sillY + 0.08, cabZ + cabLen * 0.36, 0, 0, 0, false);
  }

  mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'car_chassis' });

  // Grounded wheels (kept separate from sprung chassisGroup)
  const wbZ = len * 0.32;
  const wxOff = bodyW * 0.48;
  for (const [wx, wz] of [[-wxOff, wbZ], [wxOff, wbZ], [-wxOff, -wbZ], [wxOff, -wbZ]]) {
    const w = buildWheel(meta.wheelRadius, isSuv ? 0.22 : 0.19);
    w.position.set(wx, meta.wheelRadius, wz);
    car.add(w);
    wheels.push(w);
  }

  return wrapWithLod(car, [meta.width, meta.height, meta.length], colorHex, lodDist, wheels, {
    modelId,
    colorHex,
    frontWheels: wheels.slice(0, 2),
    bodyGroup: chassisGroup,
    chassisGroup,
    steeringWheelGroup,
    steeringMechanism: 'steering_wheel',
  });
}

function buildTwoWheeler(
  modelId: 'suzuki_access_125' | 'honda_activa' | 'hero_commuter' | 'yamaha_fz' | 'royal_enfield',
  mats: MaterialLibrary,
  colorHex: number,
  lodDist: number,
  withDriver: boolean,
): THREE.LOD {
  const meta = VEHICLE_BLUEPRINT_META[modelId];
  const bike = new THREE.Group();
  const chassisGroup = new THREE.Group();
  chassisGroup.userData.noMerge = true;
  bike.add(chassisGroup);

  const handlebarGroup = new THREE.Group();
  handlebarGroup.rotation.order = 'YXZ';
  handlebarGroup.userData.noMerge = true;

  const bodyMat = getBodyPaintMat(colorHex);
  const wheels: THREE.Object3D[] = [];
  let npcDriverGroup: THREE.Group | null = null;
  let deliveryBoxGroup: THREE.Group;

  if (modelId === 'suzuki_access_125' || modelId === 'honda_activa') {
    const isAccess = modelId === 'suzuki_access_125';
    const seatMat = isAccess ? sharedMaterials.saddleBrownMat : sharedMaterials.blackTrimMat;
    // Step-through deck & sprung rear fairing
    addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.4, 0.11, 0.78, 0, 0.28, 0.02);
    addPart(chassisGroup, bodyMat, isAccess ? 0.44 : 0.48, 0.4, 0.72, 0, 0.52, -0.34);
    addPart(chassisGroup, seatMat, 0.34, 0.13, 0.68, 0, 0.76, -0.28);
    addPart(chassisGroup, bodyMat, isAccess ? 0.38 : 0.42, 0.58, 0.22, 0, 0.56, 0.41, isAccess ? -0.14 : -0.22);
    if (isAccess) {
      addPart(chassisGroup, sharedMaterials.chromeMat, 0.32, 0.05, 0.16, 0, 0.8, -0.7, 0, 0, 0, false);
    }
    addPart(chassisGroup, sharedMaterials.tailLampMat, 0.16, 0.1, 0.06, 0, 0.66, -0.72, 0, 0, 0, false);
    if (!isAccess) {
      addCylPart(chassisGroup, mats.vehicleHeadlampMat, 0.09, 0.08, 0, 0.74, 0.52, Math.PI / 2);
    }

    // Pivoting Front Fork + Handlebar + Grips + Mirrors + Front Wheel assembly
    const pivotY = 0.76;
    const pivotZ = 0.48;
    handlebarGroup.position.set(0, pivotY, pivotZ);
    addCylPart(handlebarGroup, sharedMaterials.darkChassisMat, 0.032, 0.56, 0, -0.28, 0.04, -0.15);
    addPart(handlebarGroup, bodyMat, 0.44, 0.16, 0.22, 0, 0.24, -0.06, -0.12);
    addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.026, 0.64, 0, 0.24, -0.09, 0, 0, Math.PI / 2);
    for (const gx of [-0.31, 0.31]) {
      addCylPart(handlebarGroup, sharedMaterials.blackTrimMat, 0.032, 0.14, gx, 0.24, -0.09, 0, 0, Math.PI / 2);
      // Bar mirrors
      addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.012, 0.14, gx * 0.82, 0.34, -0.08, 0, 0, gx > 0 ? -0.25 : 0.25);
      addPart(handlebarGroup, sharedMaterials.blackTrimMat, 0.11, 0.07, 0.03, gx * 0.9, 0.41, -0.08, 0, 0, 0, false);
    }
    if (isAccess) {
      addPart(handlebarGroup, sharedMaterials.chromeMat, 0.16, 0.1, 0.32, 0, 0.36 - pivotY, 0.56 - pivotZ, 0.2);
      addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.095, 0.07, 0, 0.24, 0.02, Math.PI / 2);
      addCylPart(handlebarGroup, mats.vehicleHeadlampMat, 0.078, 0.08, 0, 0.24, 0.05, Math.PI / 2);
    }

    const fw = buildWheel(0.21, 0.1);
    fw.position.set(0, 0.21 - pivotY, 0.56 - pivotZ);
    const rw = buildWheel(0.21, 0.11);
    rw.position.set(0, 0.21, -0.52);

    handlebarGroup.add(fw);
    mergeGroupStaticMeshes(handlebarGroup, { namePrefix: 'scooter_steer' });
    bike.add(handlebarGroup, rw);
    wheels.push(fw, rw);
    if (withDriver) {
      npcDriverGroup = addSeatedRider(chassisGroup, 0.84, -0.22, 0.12);
    }
  } else {
    const isEnfield = modelId === 'royal_enfield';
    const isYamaha = modelId === 'yamaha_fz';
    addPart(
      chassisGroup,
      isEnfield ? sharedMaterials.chromeMat : sharedMaterials.darkChassisMat,
      isEnfield ? 0.38 : 0.34,
      0.38,
      0.54,
      0,
      0.44,
      0.04,
    );
    if (isEnfield) {
      addCylPart(chassisGroup, bodyMat, 0.19, 0.56, 0, 0.83, 0.22, Math.PI / 2);
      addPart(chassisGroup, sharedMaterials.chromeMat, 0.4, 0.05, 0.35, 0, 0.83, 0.22, 0, 0, 0, false);
    } else if (isYamaha) {
      addPart(chassisGroup, bodyMat, 0.46, 0.3, 0.56, 0, 0.84, 0.24, -0.1);
      addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.48, 0.16, 0.36, 0, 0.68, 0.28, 0.2);
    } else {
      addPart(chassisGroup, bodyMat, 0.32, 0.24, 0.56, 0, 0.82, 0.22);
    }

    if (isYamaha) {
      addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.28, 0.13, 0.38, 0, 0.77, -0.22);
      addPart(chassisGroup, sharedMaterials.blackTrimMat, 0.24, 0.13, 0.34, 0, 0.87, -0.54, 0.15);
    } else {
      addPart(
        chassisGroup,
        isEnfield ? sharedMaterials.saddleBrownMat : sharedMaterials.blackTrimMat,
        0.3,
        0.13,
        0.7,
        0,
        0.77,
        -0.34,
      );
    }

    if (isEnfield) {
      addCylPart(chassisGroup, sharedMaterials.chromeMat, 0.048, 1.05, 0.22, 0.3, -0.24, Math.PI / 2);
      addCylPart(chassisGroup, sharedMaterials.chromeMat, 0.042, 0.95, -0.22, 0.3, -0.26, Math.PI / 2);
    } else if (isYamaha) {
      addCylPart(chassisGroup, sharedMaterials.blackTrimMat, 0.065, 0.55, 0.22, 0.34, -0.34, Math.PI / 2 - 0.16);
    } else {
      addCylPart(chassisGroup, sharedMaterials.blackTrimMat, 0.042, 0.82, 0.2, 0.31, -0.3, Math.PI / 2);
    }
    addPart(chassisGroup, sharedMaterials.tailLampMat, 0.14, 0.08, 0.06, 0, 0.82, -0.76, 0, 0, 0, false);

    // Pivoting Motorcycle Fork + Handlebar + Grips + Mirrors + Headlamp + Front Wheel
    const pivotY = 0.78;
    const pivotZ = 0.54;
    handlebarGroup.position.set(0, pivotY, pivotZ);
    for (const fx of [-0.09, 0.09]) {
      addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.025, 0.72, fx, 0.6 - pivotY, 0.55 - pivotZ, -0.35);
    }
    const barW = isEnfield ? 0.78 : 0.7;
    addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.026, barW, 0, 1.02 - pivotY, 0.46 - pivotZ, 0, 0, Math.PI / 2);
    for (const gx of [-barW * 0.47, barW * 0.47]) {
      addCylPart(handlebarGroup, sharedMaterials.blackTrimMat, 0.032, 0.14, gx, 1.02 - pivotY, 0.46 - pivotZ, 0, 0, Math.PI / 2);
      addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.012, 0.14, gx * 0.82, 1.12 - pivotY, 0.46 - pivotZ, 0, 0, gx > 0 ? -0.25 : 0.25);
      addPart(handlebarGroup, sharedMaterials.blackTrimMat, 0.11, 0.065, 0.03, gx * 0.9, 1.19 - pivotY, 0.46 - pivotZ, 0, 0, 0, false);
    }
    addPart(handlebarGroup, sharedMaterials.darkChassisMat, 0.16, 0.06, 0.09, 0, 1.0 - pivotY, 0.54 - pivotZ, -0.35, 0, 0, false);
    addCylPart(handlebarGroup, sharedMaterials.chromeMat, isEnfield ? 0.11 : 0.095, 0.09, 0, 0.92 - pivotY, 0.62 - pivotZ, Math.PI / 2);
    addCylPart(handlebarGroup, mats.vehicleHeadlampMat, isEnfield ? 0.095 : 0.08, 0.095, 0, 0.92 - pivotY, 0.64 - pivotZ, Math.PI / 2);

    const fw = buildWheel(meta.wheelRadius, isYamaha ? 0.11 : 0.09);
    fw.position.set(0, meta.wheelRadius - pivotY, 0.68 - pivotZ);
    const rw = buildWheel(meta.wheelRadius, isYamaha ? 0.15 : 0.11);
    rw.position.set(0, meta.wheelRadius, -0.64);

    handlebarGroup.add(fw);
    mergeGroupStaticMeshes(handlebarGroup, { namePrefix: 'bike_steer' });
    bike.add(handlebarGroup, rw);
    wheels.push(fw, rw);
    if (withDriver) {
      npcDriverGroup = addSeatedRider(chassisGroup, 0.83, -0.24, isYamaha ? 0.28 : 0.14);
    }
  }

  // Rear wheel mudguard / number plate mount as 4th direct LOD0 part on bike
  const rearGuardGroup = new THREE.Group();
  addPart(rearGuardGroup, sharedMaterials.blackTrimMat, 0.17, 0.14, 0.04, 0, 0.42, -0.82, 0.25, 0, 0, false);
  bike.add(rearGuardGroup);

  deliveryBoxGroup = new THREE.Group();
  const isScooter = modelId === 'suzuki_access_125' || modelId === 'honda_activa';
  const rackBaseY = isScooter ? 0.83 : modelId === 'yamaha_fz' ? 0.94 : 0.84;
  addPart(deliveryBoxGroup, sharedMaterials.blackTrimMat, 0.38, 0.03, 0.36, 0, rackBaseY, -0.56);
  addPart(deliveryBoxGroup, sharedMaterials.deliveryOrangeMat, 0.36, 0.31, 0.34, 0, rackBaseY + 0.17, -0.56);
  addPart(deliveryBoxGroup, sharedMaterials.blackTrimMat, 0.38, 0.045, 0.36, 0, rackBaseY + 0.34, -0.56);
  addPart(deliveryBoxGroup, sharedMaterials.deliveryAmberTrimMat, 0.3, 0.05, 0.02, 0, rackBaseY + 0.18, -0.735, 0, 0, 0, false);
  addPart(deliveryBoxGroup, sharedMaterials.deliveryAmberTrimMat, 0.015, 0.05, 0.26, -0.185, rackBaseY + 0.18, -0.56, 0, 0, 0, false);
  addPart(deliveryBoxGroup, sharedMaterials.deliveryAmberTrimMat, 0.015, 0.05, 0.26, 0.185, rackBaseY + 0.18, -0.56, 0, 0, 0, false);
  deliveryBoxGroup.visible = false;
  deliveryBoxGroup.userData.noMerge = true;
  chassisGroup.add(deliveryBoxGroup);

  mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'two_wheeler_chassis' });

  return wrapWithLod(bike, [meta.width, meta.height, meta.length], colorHex, lodDist, wheels, {
    modelId,
    colorHex,
    frontWheels: wheels.slice(0, 1),
    bodyGroup: bike,
    chassisGroup,
    handlebarGroup,
    steeringMechanism: 'handlebar',
    npcDriverGroup,
    deliveryBoxGroup,
  });
}

function buildBusOrCommercial(
  modelId: 'ksrtc_bus' | 'kerala_private_bus' | 'auto_rickshaw' | 'delivery_van' | 'goods_truck',
  mats: MaterialLibrary,
  colorHex: number,
  lodDist: number,
  withDriver: boolean,
): THREE.LOD {
  const meta = VEHICLE_BLUEPRINT_META[modelId];
  const wheels: THREE.Object3D[] = [];

  if (modelId === 'auto_rickshaw') {
    const auto = new THREE.Group();
    const chassisGroup = new THREE.Group();
    chassisGroup.userData.noMerge = true;
    auto.add(chassisGroup);

    addPart(chassisGroup, sharedMaterials.yellowTaxiMat, 1.32, 0.72, 1.45, 0, 0.58, -0.35);
    addPart(chassisGroup, sharedMaterials.blackTrimMat, 1.06, 0.76, 0.85, 0, 0.62, 0.76);
    addPart(chassisGroup, sharedMaterials.yellowTaxiMat, 0.62, 0.68, 0.35, 0, 0.58, 1.24);
    addPart(chassisGroup, sharedMaterials.clearGlassMat, 1.02, 0.62, 0.06, 0, 1.22, 0.92, -0.32, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.canopyMat, 1.34, 0.16, 2.05, 0, 1.62, -0.05);
    for (const sx of [-0.62, 0.62]) {
      addCylPart(chassisGroup, sharedMaterials.chromeMat, 0.035, 0.78, sx, 1.22, -0.95);
    }
    for (const hx of [-0.36, 0.36]) {
      addCylPart(chassisGroup, mats.vehicleHeadlampMat, 0.085, 0.08, hx, 0.68, 1.42, Math.PI / 2);
      addPart(chassisGroup, sharedMaterials.tailLampMat, 0.14, 0.1, 0.05, hx * 1.4, 0.68, -1.09, 0, 0, 0, false);
    }
    const plateTex = mats.textures.createSignTexture('kl11_plate', 'KL 11', 'CALICUT TAXI', '#facc15', '#0f172a');
    const plate = new THREE.Mesh(unitBoxGeo, new THREE.MeshStandardMaterial({ map: plateTex }));
    plate.scale.set(0.42, 0.14, 0.04);
    plate.position.set(0, 0.38, 1.43);
    chassisGroup.add(plate);

    let npcDriverGroup: THREE.Group | null = null;
    if (withDriver) npcDriverGroup = addSeatedRider(chassisGroup, 0.62, 0.42, 0.06);

    // Pivoting Auto-Rickshaw T-Bar Tiller Handlebar + Front Mudguard + Front Wheel
    const pivotY = 0.78;
    const pivotZ = 1.08;
    const handlebarGroup = new THREE.Group();
    handlebarGroup.rotation.order = 'YXZ';
    handlebarGroup.userData.noMerge = true;
    handlebarGroup.position.set(0, pivotY, pivotZ);
    // Steering stem + T-bar tiller handlebar with rubber grips
    addCylPart(handlebarGroup, sharedMaterials.darkChassisMat, 0.035, 0.62, 0, -0.18, 0.02, -0.14);
    addCylPart(handlebarGroup, sharedMaterials.chromeMat, 0.026, 0.66, 0, 0.18, -0.12, 0, 0, Math.PI / 2);
    for (const gx of [-0.3, 0.3]) {
      addCylPart(handlebarGroup, sharedMaterials.blackTrimMat, 0.034, 0.15, gx, 0.18, -0.12, 0, 0, Math.PI / 2);
    }
    addPart(handlebarGroup, sharedMaterials.yellowTaxiMat, 0.22, 0.12, 0.36, 0, 0.4 - pivotY, 1.15 - pivotZ, 0.1);

    const fw = buildWheel(0.24, 0.14);
    fw.position.set(0, 0.24 - pivotY, 1.15 - pivotZ);
    handlebarGroup.add(fw);
    mergeGroupStaticMeshes(handlebarGroup, { namePrefix: 'auto_tiller' });
    auto.add(handlebarGroup);

    const rl = buildWheel(0.24, 0.16);
    rl.position.set(-0.62, 0.24, -0.68);
    const rr = buildWheel(0.24, 0.16);
    rr.position.set(0.62, 0.24, -0.68);
    auto.add(rl, rr);
    wheels.push(fw, rl, rr);

    mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'auto_chassis' });

    return wrapWithLod(auto, [meta.width, meta.height, meta.length], 0xf59e0b, lodDist, wheels, {
      modelId,
      colorHex: 0xf59e0b,
      frontWheels: [fw],
      bodyGroup: chassisGroup,
      chassisGroup,
      handlebarGroup,
      steeringMechanism: 'tiller',
      npcDriverGroup,
    });
  }

  if (modelId === 'ksrtc_bus' || modelId === 'kerala_private_bus') {
    const isKsrtc = modelId === 'ksrtc_bus';
    const bus = new THREE.Group();
    const chassisGroup = new THREE.Group();
    chassisGroup.userData.noMerge = true;
    bus.add(chassisGroup);

    const primaryMat = isKsrtc ? sharedMaterials.ksrtcRedMat : getBodyPaintMat(colorHex);
    const stripeMat = isKsrtc ? sharedMaterials.ksrtcYellowMat : sharedMaterials.creamMat;
    const len = meta.length;

    addPart(chassisGroup, primaryMat, meta.width, 1.24, len, 0, 1.02, 0);
    addPart(chassisGroup, stripeMat, meta.width + 0.03, 0.24, len - 0.1, 0, 1.48, 0, 0, 0, 0, false);
    if (!isKsrtc) {
      addPart(chassisGroup, sharedMaterials.ksrtcYellowMat, meta.width + 0.04, 0.12, len * 0.72, 0, 0.88, -0.35, 0, 0, 0, false);
    }
    addPart(chassisGroup, sharedMaterials.clearGlassMat, meta.width - 0.07, 1.12, len - 0.15, 0, 2.2, 0, 0, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.darkChassisMat, meta.width - 0.35, 0.34, 0.45, 0, 1.45, len * 0.42, 0, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.creamMat, meta.width - 0.03, 0.28, len - 0.05, 0, 2.9, 0);

    // Large Bus Steering Wheel on Indian RHD driver station (-X)
    const busSteering = buildSteeringWheel(0.24, -0.45);
    busSteering.position.set(isKsrtc ? -0.62 : -0.6, 1.72, len * 0.39);
    chassisGroup.add(busSteering);
    const steeringWheelGroup = busSteering.children[0] ?? busSteering;

    for (const hx of [-0.85, 0.85]) {
      addPart(chassisGroup, mats.vehicleHeadlampMat, 0.28, 0.16, 0.08, hx, 0.72, len * 0.5 + 0.02, 0, 0, 0, false);
      addPart(chassisGroup, sharedMaterials.tailLampMat, 0.26, 0.18, 0.08, hx, 0.82, -len * 0.5 - 0.02, 0, 0, 0, false);
    }

    const signKey = isKsrtc ? 'bus_dest_ksrtc' : 'bus_dest_kzd';
    const destTex = isKsrtc
      ? mats.textures.createSignTexture(signKey, 'കെ.എസ്.ആർ.ടി.സി', 'KSRTC SUPER FAST · CLT', '#7f1d1d', '#fde047')
      : mats.textures.createSignTexture(signKey, 'മാനാഞ്ചിറ · ബീച്ച്', 'MANANCHIRA - BEACH', '#09090b', '#fbbf24');
    const dest = new THREE.Mesh(
      unitBoxGeo,
      new THREE.MeshStandardMaterial({ map: destTex, emissive: 0xffffff, emissiveMap: destTex, emissiveIntensity: 0.55 }),
    );
    dest.scale.set(1.78, 0.34, 0.08);
    dest.position.set(0, 2.66, len * 0.5 - 0.04);
    chassisGroup.add(dest);

    mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'bus_chassis' });

    const wzF = len * 0.31;
    const wzR = -len * 0.3;
    for (const [wx, wz] of [[-1.18, wzF], [1.18, wzF], [-1.18, wzR], [1.18, wzR]]) {
      const w = buildWheel(meta.wheelRadius, 0.28);
      w.position.set(wx, meta.wheelRadius, wz);
      bus.add(w);
      wheels.push(w);
    }
    return wrapWithLod(bus, [meta.width, meta.height, meta.length], isKsrtc ? 0xb91c1c : colorHex, lodDist, wheels, {
      modelId,
      colorHex: isKsrtc ? 0xb91c1c : colorHex,
      frontWheels: wheels.slice(0, 2),
      bodyGroup: chassisGroup,
      chassisGroup,
      steeringWheelGroup,
      steeringMechanism: 'steering_wheel',
    });
  }

  if (modelId === 'delivery_van') {
    const van = new THREE.Group();
    const chassisGroup = new THREE.Group();
    chassisGroup.userData.noMerge = true;
    van.add(chassisGroup);

    const cabMat = getBodyPaintMat(0xf8fafc);
    const boxMat = getBodyPaintMat(colorHex === 0xf8fafc ? 0x1d4ed8 : colorHex);
    addPart(chassisGroup, cabMat, 1.62, 1.48, 1.55, 0, 1.05, 1.4);
    addPart(chassisGroup, sharedMaterials.clearGlassMat, 1.48, 0.58, 0.08, 0, 1.42, 2.18, 0, 0, 0, false);
    addPart(chassisGroup, boxMat, 1.68, 1.72, 2.75, 0, 1.24, -0.78);
    for (const hx of [-0.56, 0.56]) {
      addPart(chassisGroup, mats.vehicleHeadlampMat, 0.2, 0.12, 0.08, hx, 0.65, 2.2, 0, 0, 0, false);
    }
    const vanSteering = buildSteeringWheel(0.19, -0.38);
    vanSteering.position.set(-0.38, 1.28, 1.78);
    chassisGroup.add(vanSteering);
    const steeringWheelGroup = vanSteering.children[0] ?? vanSteering;

    mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'van_chassis' });

    for (const [wx, wz] of [[-0.78, 1.42], [0.78, 1.42], [-0.78, -1.4], [0.78, -1.4]]) {
      const w = buildWheel(meta.wheelRadius, 0.2);
      w.position.set(wx, meta.wheelRadius, wz);
      van.add(w);
      wheels.push(w);
    }
    return wrapWithLod(van, [meta.width, meta.height, meta.length], colorHex, lodDist, wheels, {
      modelId,
      colorHex,
      frontWheels: wheels.slice(0, 2),
      bodyGroup: chassisGroup,
      chassisGroup,
      steeringWheelGroup,
      steeringMechanism: 'steering_wheel',
    });
  }

  // Indian Goods Carrier Lorry (goods_truck)
  const truck = new THREE.Group();
  const chassisGroup = new THREE.Group();
  chassisGroup.userData.noMerge = true;
  truck.add(chassisGroup);

  const cabMat = getBodyPaintMat(colorHex);
  const cargoWoodMat = sharedMaterials.saddleBrownMat;
  addPart(chassisGroup, cabMat, 2.12, 1.78, 1.95, 0, 1.32, 2.15);
  addPart(chassisGroup, sharedMaterials.ksrtcYellowMat, 2.16, 0.24, 0.2, 0, 0.54, 3.16);
  addPart(chassisGroup, sharedMaterials.clearGlassMat, 1.92, 0.64, 0.08, 0, 1.7, 3.14, 0, 0, 0, false);
  addPart(chassisGroup, cargoWoodMat, 2.24, 1.45, 4.2, 0, 1.38, -1.05);
  addPart(chassisGroup, sharedMaterials.canopyMat, 2.2, 0.72, 4.15, 0, 2.38, -1.05);
  for (const hx of [-0.78, 0.78]) {
    addPart(chassisGroup, mats.vehicleHeadlampMat, 0.24, 0.14, 0.08, hx, 0.8, 3.15, 0, 0, 0, false);
    addPart(chassisGroup, sharedMaterials.tailLampMat, 0.22, 0.14, 0.08, hx, 0.76, -3.16, 0, 0, 0, false);
  }
  const truckSteering = buildSteeringWheel(0.23, -0.44);
  truckSteering.position.set(-0.52, 1.62, 2.66);
  chassisGroup.add(truckSteering);
  const steeringWheelGroup = truckSteering.children[0] ?? truckSteering;

  mergeGroupStaticMeshes(chassisGroup, { namePrefix: 'truck_chassis' });

  for (const [wx, wz] of [[-1.02, 2.15], [1.02, 2.15], [-1.02, -1.9], [1.02, -1.9]]) {
    const w = buildWheel(meta.wheelRadius, 0.26);
    w.position.set(wx, meta.wheelRadius, wz);
    truck.add(w);
    wheels.push(w);
  }
  return wrapWithLod(truck, [meta.width, meta.height, meta.length], colorHex, lodDist, wheels, {
    modelId,
    colorHex,
    frontWheels: wheels.slice(0, 2),
    bodyGroup: chassisGroup,
    chassisGroup,
    steeringWheelGroup,
    steeringMechanism: 'steering_wheel',
  });
}

export function createVehicleModelLOD(
  modelId: VehicleModelId,
  mats: MaterialLibrary,
  options?: { colorHex?: number; lodDist?: number; withDriver?: boolean },
): THREE.LOD {
  const meta = VEHICLE_BLUEPRINT_META[modelId];
  const colorHex = options?.colorHex ?? meta.defaultColors[0];
  const lodDist = options?.lodDist ?? (meta.category === 'bus' || meta.category === 'truck' ? 115 : meta.category === 'scooter' || meta.category === 'motorcycle' ? 72 : 92);
  const withDriver = options?.withDriver ?? false;

  switch (modelId) {
    case 'maruti_swift':
    case 'maruti_alto':
    case 'maruti_baleno':
    case 'maruti_wagonr':
    case 'hyundai_i20':
    case 'hyundai_creta':
    case 'tata_nexon':
      return buildHatchbackOrSuv(modelId, mats, colorHex, lodDist);
    case 'suzuki_access_125':
    case 'honda_activa':
    case 'hero_commuter':
    case 'yamaha_fz':
    case 'royal_enfield':
      return buildTwoWheeler(modelId, mats, colorHex, lodDist, withDriver);
    case 'ksrtc_bus':
    case 'kerala_private_bus':
    case 'auto_rickshaw':
    case 'delivery_van':
    case 'goods_truck':
      return buildBusOrCommercial(modelId, mats, colorHex, lodDist, withDriver);
  }
}

// Backward-compatible named builders used across Phase 2/4/world tests
export function createAutoRickshawLOD(mats: MaterialLibrary, lodDist = 85): THREE.LOD {
  return createVehicleModelLOD('auto_rickshaw', mats, { lodDist });
}

export function createCityBusLOD(mats: MaterialLibrary, lodDist = 115): THREE.LOD {
  return createVehicleModelLOD('ksrtc_bus', mats, { lodDist });
}

export function createCarLOD(mats: MaterialLibrary, colorHex: number, isSuv = false, lodDist = 90): THREE.LOD {
  return createVehicleModelLOD(isSuv ? 'hyundai_creta' : 'maruti_swift', mats, { colorHex, lodDist });
}

export function createScooterLOD(mats: MaterialLibrary, colorHex = 0x0f766e, lodDist = 65): THREE.LOD {
  return createVehicleModelLOD('suzuki_access_125', mats, { colorHex, lodDist });
}

export function createMotorcycleLOD(mats: MaterialLibrary, colorHex = 0x1d4ed8, lodDist = 70): THREE.LOD {
  return createVehicleModelLOD('yamaha_fz', mats, { colorHex, lodDist });
}

export function createDeliveryTruckLOD(mats: MaterialLibrary, lodDist = 110): THREE.LOD {
  return createVehicleModelLOD('goods_truck', mats, { lodDist });
}

export function createFishingBoatLOD(lodDist = 130): THREE.LOD {
  const boat = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.5 });
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.05, 7.6), hullMat);
  hull.position.set(0, 0.35, 0);
  hull.castShadow = true;
  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.2, 4), trimMat);
  bow.rotation.x = Math.PI / 2;
  bow.rotation.z = Math.PI / 4;
  bow.position.set(0, 0.55, 4.7);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 1.8), cabinMat);
  cabin.position.set(0, 1.35, -0.6);
  cabin.castShadow = true;

  boat.add(hull, bow, cabin);
  return wrapWithLod(boat, [2.4, 2.1, 8.8], 0x7c2d12, lodDist);
}
