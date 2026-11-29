import type {
  ActiveFavorState,
  CompletedDeliveryRecord,
  LifestyleActivityId,
  LifestyleUpgradeId,
  LocalFavorSpec,
  PlayerProgressionState,
  ReputationTier,
  VehicleUpgradeId,
  VehicleUpgradeMap,
  WalletTransactionRecord,
} from '../types.ts';
import type { VehicleModelId } from '../world/VehicleVisualFactory.ts';
import {
  KOZHIKODE_LANDMARKS,
  VEHICLE_UPGRADES_CATALOG,
} from './LifestyleCatalog.ts';

export interface LifestyleUpgradeSpec {
  id: LifestyleUpgradeId;
  name: string;
  malayalamName: string;
  description: string;
  costInr: number;
  category: 'delivery_gear' | 'vehicle_tuning' | 'lifestyle';
  tipMultiplierBonus: number;
  conditionProtectionBonus: number;
}

export interface PurchasableVehicleSpec {
  modelId: VehicleModelId;
  name: string;
  subtitle: string;
  priceInr: number;
  requiredDeliveries: number;
  colorHex: number;
}

export const LIFESTYLE_UPGRADES_CATALOG: LifestyleUpgradeSpec[] = [
  {
    id: 'thermal_bag_pro',
    name: 'Insulated Malabar Pro Bag',
    malayalamName: 'തെർമൽ ഡെലിവറി ബാഗ് പ്രോ',
    description: 'Retains biryani heat longer & cushions bumps (+15% tips, -40% bump wear).',
    costInr: 450,
    category: 'delivery_gear',
    tipMultiplierBonus: 0.15,
    conditionProtectionBonus: 0.4,
  },
  {
    id: 'scooter_tune',
    name: 'West Hill Suspension & Cushioned Carrier',
    malayalamName: 'സ്കൂട്ടർ സസ്പെൻഷൻ ട്യൂൺ',
    description: 'Smooths cobblestone & speed-breaker jars (+10% tips, -30% bump wear).',
    costInr: 750,
    category: 'vehicle_tuning',
    tipMultiplierBonus: 0.1,
    conditionProtectionBonus: 0.3,
  },
  {
    id: 'malabar_uniform',
    name: 'Kozhikode Courier Linen Jacket',
    malayalamName: 'കൊറിയർ ജാക്കറ്റ്',
    description: 'Smart local courier look respected by shopkeepers (+15% customer tips).',
    costInr: 600,
    category: 'lifestyle',
    tipMultiplierBonus: 0.15,
    conditionProtectionBonus: 0,
  },
  {
    id: 'coastal_tourer_upgrade',
    name: 'Waterproof Monsoon Cover & Phone Mount',
    malayalamName: 'മഴക്കാല പ്രൊട്ടക്ഷൻ കിറ്റ്',
    description: 'All-weather rain seal & crisp route visibility (+12% bonus pay).',
    costInr: 950,
    category: 'delivery_gear',
    tipMultiplierBonus: 0.12,
    conditionProtectionBonus: 0.15,
  },
  {
    id: 'tharavadu_comfort',
    name: 'Tharavadu Courtyard Coffee & Rest Upgrade',
    malayalamName: 'തറവാട് വീട് നവീകരണം',
    description: 'Upgrades Arjun’s West Hill home comfort & unlocks +20 reputation prestige.',
    costInr: 1800,
    category: 'lifestyle',
    tipMultiplierBonus: 0.1,
    conditionProtectionBonus: 0,
  },
];

export const PURCHASABLE_VEHICLES_CATALOG: PurchasableVehicleSpec[] = [
  {
    modelId: 'honda_activa',
    name: 'Honda Activa 6G',
    subtitle: 'Starter City Scooter · Reliable & nimble in SM Street traffic',
    priceInr: 0,
    requiredDeliveries: 0,
    colorHex: 0xe2e8f0,
  },
  {
    modelId: 'suzuki_access_125',
    name: 'Suzuki Access 125',
    subtitle: 'Malabar Delivery Favourite · Quick pickup & plush seat',
    priceInr: 650,
    requiredDeliveries: 0,
    colorHex: 0x0f766e,
  },
  {
    modelId: 'hero_commuter',
    name: 'Hero Splendor Commuter',
    subtitle: 'High-mileage highway & bypass rider',
    priceInr: 1100,
    requiredDeliveries: 1,
    colorHex: 0x111827,
  },
  {
    modelId: 'yamaha_fz',
    name: 'Yamaha FZ Street',
    subtitle: 'Sporty Kozhikode city commuter for Mavoor & Bypass',
    priceInr: 1950,
    requiredDeliveries: 3,
    colorHex: 0x1d4ed8,
  },
  {
    modelId: 'royal_enfield',
    name: 'Royal Enfield Classic 350',
    subtitle: 'Iconic Malabar cruiser for Beypore & Beach evening rides',
    priceInr: 3200,
    requiredDeliveries: 5,
    colorHex: 0x18181b,
  },
  {
    modelId: 'auto_rickshaw',
    name: 'Kerala Passenger Auto',
    subtitle: 'Classic yellow-black Kozhikode auto with roomy tray',
    priceInr: 2600,
    requiredDeliveries: 4,
    colorHex: 0xf59e0b,
  },
  {
    modelId: 'maruti_alto',
    name: 'Maruti Suzuki Alto',
    subtitle: 'Compact enclosed city hatchback for rainy monsoon deliveries',
    priceInr: 4200,
    requiredDeliveries: 6,
    colorHex: 0x0284c7,
  },
  {
    modelId: 'maruti_swift',
    name: 'Maruti Suzuki Swift',
    subtitle: 'Peppy city hatchback loved across Kozhikode',
    priceInr: 5800,
    requiredDeliveries: 8,
    colorHex: 0xdc2626,
  },
  {
    modelId: 'tata_nexon',
    name: 'Tata Nexon SUV',
    subtitle: 'All-road compact SUV built for highway & Medical College trips',
    priceInr: 8500,
    requiredDeliveries: 12,
    colorHex: 0x0f766e,
  },
];

export function computeReputationTier(score: number): ReputationTier {
  if (score >= 500) return 'Kozhikode Legend';
  if (score >= 280) return 'Malabar Trusted Courier';
  if (score >= 140) return 'City Regular';
  if (score >= 45) return 'Neighbourhood Rider';
  return 'Newcomer';
}

export function createDefaultProgressionState(): PlayerProgressionState {
  return {
    schemaVersion: 2,
    walletBalanceInr: 250,
    totalEarnedInr: 0,
    totalSpentInr: 0,
    completedDeliveries: 0,
    reputationScore: 10,
    reputationTier: 'Newcomer',
    bagEquipped: true,
    discoveredRestaurants: ['rest_westhill_chai'],
    discoveredDistricts: ['protagonist_home'],
    discoveredLandmarks: ['landmark_west_hill_home'],
    completedActivities: [],
    ownedVehicleModels: ['honda_activa'],
    vehicleUpgrades: {},
    unlockedUpgrades: [],
    completedFavors: [],
    activeFavor: null,
    deliveryHistory: [],
    transactions: [],
    foodConsumedCount: 0,
    updatedAt: Date.now(),
  };
}

export function sanitizeProgressionState(
  raw: Partial<PlayerProgressionState> | null | undefined,
): PlayerProgressionState {
  const def = createDefaultProgressionState();
  if (!raw || typeof raw !== 'object') return def;

  const rep =
    typeof raw.reputationScore === 'number' && Number.isFinite(raw.reputationScore)
      ? Math.max(0, Math.round(raw.reputationScore))
      : def.reputationScore;

  const owned = Array.isArray(raw.ownedVehicleModels)
    ? (raw.ownedVehicleModels.filter((m) =>
        PURCHASABLE_VEHICLES_CATALOG.some((spec) => spec.modelId === m),
      ) as VehicleModelId[])
    : [...def.ownedVehicleModels];
  if (!owned.includes('honda_activa')) {
    owned.unshift('honda_activa');
  }

  const upgrades = Array.isArray(raw.unlockedUpgrades)
    ? (raw.unlockedUpgrades.filter((id) =>
        LIFESTYLE_UPGRADES_CATALOG.some((spec) => spec.id === id),
      ) as LifestyleUpgradeId[])
    : [];

  const sanitizedVehicleUpgrades: VehicleUpgradeMap = {};
  if (raw.vehicleUpgrades && typeof raw.vehicleUpgrades === 'object') {
    for (const model of owned) {
      const list = raw.vehicleUpgrades[model];
      if (Array.isArray(list)) {
        const clean = [...new Set(
          list.filter((uid) => VEHICLE_UPGRADES_CATALOG.some((spec) => spec.id === uid)),
        )] as VehicleUpgradeId[];
        if (clean.length > 0) {
          sanitizedVehicleUpgrades[model] = clean;
        }
      }
    }
  }

  const validLandmarks = Array.isArray(raw.discoveredLandmarks)
    ? [...new Set(
        raw.discoveredLandmarks.filter(
          (id) => typeof id === 'string' && KOZHIKODE_LANDMARKS.some((l) => l.id === id),
        ),
      )]
    : [...def.discoveredLandmarks];

  const validActivities = Array.isArray(raw.completedActivities)
    ? ([...new Set(raw.completedActivities.filter((id) => typeof id === 'string'))] as LifestyleActivityId[])
    : [];

  return {
    schemaVersion: 2,
    walletBalanceInr:
      typeof raw.walletBalanceInr === 'number' && Number.isFinite(raw.walletBalanceInr)
        ? Math.max(0, Math.round(raw.walletBalanceInr))
        : def.walletBalanceInr,
    totalEarnedInr:
      typeof raw.totalEarnedInr === 'number' && Number.isFinite(raw.totalEarnedInr)
        ? Math.max(0, Math.round(raw.totalEarnedInr))
        : def.totalEarnedInr,
    totalSpentInr:
      typeof raw.totalSpentInr === 'number' && Number.isFinite(raw.totalSpentInr)
        ? Math.max(0, Math.round(raw.totalSpentInr))
        : 0,
    completedDeliveries:
      typeof raw.completedDeliveries === 'number' && Number.isFinite(raw.completedDeliveries)
        ? Math.max(0, Math.round(raw.completedDeliveries))
        : def.completedDeliveries,
    reputationScore: rep,
    reputationTier: computeReputationTier(rep),
    bagEquipped: typeof raw.bagEquipped === 'boolean' ? raw.bagEquipped : true,
    discoveredRestaurants: Array.isArray(raw.discoveredRestaurants)
      ? [...new Set(raw.discoveredRestaurants.filter((x) => typeof x === 'string'))]
      : [...def.discoveredRestaurants],
    discoveredDistricts: Array.isArray(raw.discoveredDistricts)
      ? [...new Set(raw.discoveredDistricts.filter((x) => typeof x === 'string'))]
      : [...def.discoveredDistricts],
    discoveredLandmarks: validLandmarks,
    completedActivities: validActivities,
    ownedVehicleModels: [...new Set(owned)],
    vehicleUpgrades: sanitizedVehicleUpgrades,
    unlockedUpgrades: [...new Set(upgrades)],
    completedFavors: Array.isArray(raw.completedFavors)
      ? [...new Set(raw.completedFavors.filter((x) => typeof x === 'string'))]
      : [],
    activeFavor:
      raw.activeFavor && typeof raw.activeFavor === 'object' && typeof raw.activeFavor.favorId === 'string'
        ? raw.activeFavor
        : null,
    deliveryHistory: Array.isArray(raw.deliveryHistory)
      ? raw.deliveryHistory.slice(0, 25)
      : [],
    transactions: Array.isArray(raw.transactions)
      ? raw.transactions.slice(0, 40)
      : [],
    foodConsumedCount:
      typeof raw.foodConsumedCount === 'number' && Number.isFinite(raw.foodConsumedCount)
        ? Math.max(0, Math.round(raw.foodConsumedCount))
        : 0,
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : Date.now(),
  };
}

export class LifestyleProgression {
  private state: PlayerProgressionState;

  constructor(initial?: Partial<PlayerProgressionState> | null) {
    this.state = sanitizeProgressionState(initial);
  }

  getState(): PlayerProgressionState {
    const clonedUpgrades: VehicleUpgradeMap = {};
    for (const [k, v] of Object.entries(this.state.vehicleUpgrades)) {
      if (Array.isArray(v)) {
        clonedUpgrades[k as VehicleModelId] = [...v];
      }
    }
    return {
      ...this.state,
      discoveredRestaurants: [...this.state.discoveredRestaurants],
      discoveredDistricts: [...this.state.discoveredDistricts],
      discoveredLandmarks: [...this.state.discoveredLandmarks],
      completedActivities: [...this.state.completedActivities],
      ownedVehicleModels: [...this.state.ownedVehicleModels],
      vehicleUpgrades: clonedUpgrades,
      unlockedUpgrades: [...this.state.unlockedUpgrades],
      completedFavors: [...this.state.completedFavors],
      activeFavor: this.state.activeFavor ? { ...this.state.activeFavor } : null,
      deliveryHistory: [...this.state.deliveryHistory],
      transactions: [...this.state.transactions],
    };
  }

  restore(saved: Partial<PlayerProgressionState> | null | undefined): void {
    this.state = sanitizeProgressionState(saved);
  }

  setBagEquipped(equipped: boolean): void {
    this.state.bagEquipped = equipped;
    this.state.updatedAt = Date.now();
  }

  hasUpgrade(id: LifestyleUpgradeId): boolean {
    return this.state.unlockedUpgrades.includes(id);
  }

  getVehicleUpgrades(modelId: VehicleModelId): VehicleUpgradeId[] {
    return [...(this.state.vehicleUpgrades[modelId] ?? [])];
  }

  getTipBonusMultiplier(): number {
    let bonus = 1.0;
    for (const id of this.state.unlockedUpgrades) {
      const spec = LIFESTYLE_UPGRADES_CATALOG.find((u) => u.id === id);
      if (spec) bonus += spec.tipMultiplierBonus;
    }
    return Number(bonus.toFixed(2));
  }

  getBumpMitigationFactor(): number {
    let reduction = 0;
    for (const id of this.state.unlockedUpgrades) {
      const spec = LIFESTYLE_UPGRADES_CATALOG.find((u) => u.id === id);
      if (spec) reduction += spec.conditionProtectionBonus;
    }
    return Math.max(0.25, 1 - Math.min(0.75, reduction));
  }

  private pushTransaction(tx: Omit<WalletTransactionRecord, 'id'>): WalletTransactionRecord {
    const entry: WalletTransactionRecord = {
      ...tx,
      id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    };
    this.state.transactions.unshift(entry);
    if (this.state.transactions.length > 40) {
      this.state.transactions.length = 40;
    }
    return entry;
  }

  spendCurrency(
    amountInr: number,
    category: WalletTransactionRecord['category'],
    label: string,
  ): { ok: boolean; reason: string; transaction?: WalletTransactionRecord } {
    if (!Number.isFinite(amountInr) || amountInr <= 0) {
      return { ok: false, reason: 'Invalid purchase amount' };
    }
    const cleanCost = Math.round(amountInr);
    if (this.state.walletBalanceInr < cleanCost) {
      return {
        ok: false,
        reason: `Insufficient balance: need ₹${cleanCost} (wallet ₹${this.state.walletBalanceInr})`,
      };
    }
    this.state.walletBalanceInr -= cleanCost;
    this.state.totalSpentInr += cleanCost;
    const transaction = this.pushTransaction({
      kind: 'spend',
      category,
      label,
      amountInr: cleanCost,
      balanceAfterInr: this.state.walletBalanceInr,
      timestamp: Date.now(),
    });
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Spent ₹${cleanCost} · ${label}`, transaction };
  }

  earnCurrency(
    amountInr: number,
    category: WalletTransactionRecord['category'],
    label: string,
    reputationGain = 0,
  ): { ok: boolean; reason: string; transaction?: WalletTransactionRecord } {
    if (!Number.isFinite(amountInr) || amountInr <= 0) {
      return { ok: false, reason: 'Invalid earning amount' };
    }
    const cleanAmount = Math.round(amountInr);
    this.state.walletBalanceInr += cleanAmount;
    this.state.totalEarnedInr += cleanAmount;
    if (reputationGain > 0) {
      this.state.reputationScore += Math.round(reputationGain);
      this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    }
    const transaction = this.pushTransaction({
      kind: 'earn',
      category,
      label,
      amountInr: cleanAmount,
      balanceAfterInr: this.state.walletBalanceInr,
      timestamp: Date.now(),
    });
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Earned ₹${cleanAmount} · ${label}`, transaction };
  }

  discoverDistrict(districtId: string): boolean {
    if (!districtId || this.state.discoveredDistricts.includes(districtId)) return false;
    this.state.discoveredDistricts.push(districtId);
    this.state.reputationScore += 5;
    this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    this.state.updatedAt = Date.now();
    return true;
  }

  discoverRestaurant(restaurantId: string): boolean {
    if (!restaurantId || this.state.discoveredRestaurants.includes(restaurantId)) return false;
    this.state.discoveredRestaurants.push(restaurantId);
    this.state.reputationScore += 8;
    this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    this.state.updatedAt = Date.now();
    return true;
  }

  discoverLandmark(landmarkId: string): boolean {
    if (!landmarkId || !KOZHIKODE_LANDMARKS.some((l) => l.id === landmarkId)) return false;
    if (this.state.discoveredLandmarks.includes(landmarkId)) return false;
    this.state.discoveredLandmarks.push(landmarkId);
    this.state.reputationScore += 12;
    this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    this.state.updatedAt = Date.now();
    return true;
  }

  recordLifestyleActivity(activityId: LifestyleActivityId, bumpFoodCount = false): boolean {
    if (bumpFoodCount) {
      this.state.foodConsumedCount += 1;
    }
    const firstTime = !this.state.completedActivities.includes(activityId);
    if (firstTime) {
      this.state.completedActivities.push(activityId);
      this.state.reputationScore += 8;
      this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    }
    this.state.updatedAt = Date.now();
    return firstTime;
  }

  recordCompletedDelivery(record: CompletedDeliveryRecord): void {
    this.state.walletBalanceInr += record.earnedInr;
    this.state.totalEarnedInr += record.earnedInr;
    this.state.completedDeliveries += 1;
    const repGain = record.foodCondition >= 90 ? 25 : 18;
    this.state.reputationScore += repGain;
    this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    this.state.deliveryHistory.unshift(record);
    if (this.state.deliveryHistory.length > 25) {
      this.state.deliveryHistory.length = 25;
    }
    this.pushTransaction({
      kind: 'earn',
      category: 'delivery',
      label: `${record.restaurantName} → ${record.customerName}`,
      amountInr: record.earnedInr,
      balanceAfterInr: this.state.walletBalanceInr,
      timestamp: record.completedAt || Date.now(),
    });
    if (!this.state.discoveredRestaurants.includes(record.restaurantId)) {
      this.state.discoveredRestaurants.push(record.restaurantId);
    }
    this.state.updatedAt = Date.now();
  }

  purchaseUpgrade(upgradeId: LifestyleUpgradeId): { ok: boolean; reason: string; costInr?: number } {
    const spec = LIFESTYLE_UPGRADES_CATALOG.find((u) => u.id === upgradeId);
    if (!spec) {
      return { ok: false, reason: 'Unknown lifestyle upgrade' };
    }
    if (this.state.unlockedUpgrades.includes(upgradeId)) {
      return { ok: false, reason: `${spec.name} is already unlocked` };
    }
    const spend = this.spendCurrency(spec.costInr, 'upgrade', spec.name);
    if (!spend.ok) {
      return {
        ok: false,
        reason: `Need ₹${spec.costInr} (currently ₹${this.state.walletBalanceInr})`,
      };
    }
    this.state.unlockedUpgrades.push(upgradeId);
    if (upgradeId === 'tharavadu_comfort') {
      this.state.reputationScore += 20;
      this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    }
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Unlocked ${spec.name}`, costInr: spec.costInr };
  }

  purchaseVehicle(modelId: VehicleModelId): { ok: boolean; reason: string; spec?: PurchasableVehicleSpec } {
    const spec = PURCHASABLE_VEHICLES_CATALOG.find((v) => v.modelId === modelId);
    if (!spec) {
      return { ok: false, reason: 'Vehicle not listed in showroom' };
    }
    if (this.state.ownedVehicleModels.includes(modelId)) {
      return { ok: false, reason: `${spec.name} is already in your garage` };
    }
    if (this.state.completedDeliveries < spec.requiredDeliveries) {
      return {
        ok: false,
        reason: `Complete ${spec.requiredDeliveries} deliveries to unlock ${spec.name}`,
      };
    }
    const spend = this.spendCurrency(spec.priceInr, 'vehicle', `Purchased ${spec.name}`);
    if (!spend.ok) {
      return {
        ok: false,
        reason: `Need ₹${spec.priceInr} (wallet ₹${this.state.walletBalanceInr})`,
      };
    }
    this.state.ownedVehicleModels.push(modelId);
    this.state.reputationScore += 15;
    this.state.reputationTier = computeReputationTier(this.state.reputationScore);
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Purchased ${spec.name}!`, spec };
  }

  purchaseVehicleUpgrade(
    modelId: VehicleModelId,
    upgradeId: VehicleUpgradeId,
  ): { ok: boolean; reason: string } {
    if (!this.state.ownedVehicleModels.includes(modelId)) {
      return { ok: false, reason: 'Own this vehicle in your Garage before upgrading it' };
    }
    const spec = VEHICLE_UPGRADES_CATALOG.find((u) => u.id === upgradeId);
    if (!spec) {
      return { ok: false, reason: 'Unknown vehicle upgrade' };
    }
    const existing = this.state.vehicleUpgrades[modelId] ?? [];
    if (existing.includes(upgradeId)) {
      return { ok: false, reason: `${spec.name} is already installed on this vehicle` };
    }
    const spend = this.spendCurrency(spec.costInr, 'upgrade', `${spec.shortLabel} (${modelId})`);
    if (!spend.ok) {
      return { ok: false, reason: spend.reason };
    }
    this.state.vehicleUpgrades[modelId] = [...existing, upgradeId];
    this.recordLifestyleActivity('upgrade_vehicle', false);
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Installed ${spec.name} on your vehicle!` };
  }

  startFavor(spec: LocalFavorSpec): { ok: boolean; reason: string; activeFavor?: ActiveFavorState } {
    if (this.state.activeFavor) {
      return { ok: false, reason: `Finish or cancel "${this.state.activeFavor.description}" first` };
    }
    const activeFavor: ActiveFavorState = {
      favorId: spec.id,
      npcName: spec.npcName,
      npcRole: spec.npcRole,
      description: spec.requiredItemLabel,
      targetPlaceName: spec.targetPlaceName,
      completionPlaceName: spec.completionPlaceName,
      targetX: spec.targetX,
      targetZ: spec.targetZ,
      completionX: spec.completionX,
      completionZ: spec.completionZ,
      rewardInr: spec.rewardInr,
      stage: 'collect_or_visit',
      startedAt: Date.now(),
    };
    this.state.activeFavor = activeFavor;
    this.state.updatedAt = Date.now();
    return { ok: true, reason: `Helping ${spec.npcName}: ${spec.targetPlaceName}`, activeFavor };
  }

  advanceFavorStage(): boolean {
    if (!this.state.activeFavor || this.state.activeFavor.stage !== 'collect_or_visit') {
      return false;
    }
    this.state.activeFavor = {
      ...this.state.activeFavor,
      stage: 'return_to_npc',
    };
    this.state.updatedAt = Date.now();
    return true;
  }

  completeActiveFavor(reputationBonus = 25): { ok: boolean; reason: string; earnedInr?: number } {
    const active = this.state.activeFavor;
    if (!active) {
      return { ok: false, reason: 'No active local favour' };
    }
    this.state.activeFavor = null;
    if (!this.state.completedFavors.includes(active.favorId)) {
      this.state.completedFavors.push(active.favorId);
    }
    this.earnCurrency(
      active.rewardInr,
      'favor',
      `Local favour for ${active.npcName}`,
      reputationBonus,
    );
    this.recordLifestyleActivity('complete_local_favor', false);
    this.state.updatedAt = Date.now();
    return {
      ok: true,
      reason: `Thank you from ${active.npcName}! +₹${active.rewardInr}`,
      earnedInr: active.rewardInr,
    };
  }

  abandonActiveFavor(): void {
    this.state.activeFavor = null;
    this.state.updatedAt = Date.now();
  }
}
