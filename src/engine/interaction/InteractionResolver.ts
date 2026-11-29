import type { NearbyBuildingSummary } from '../types.ts';

export type InteractionActionKind =
  | 'collect_order'
  | 'deliver_order'
  | 'enter_house'
  | 'open_door'
  | 'talk'
  | 'enter_vehicle'
  | 'exit_vehicle'
  | 'use_shop'
  | 'drink_tea'
  | 'sit'
  | 'stand_up'
  | 'interact';

export interface ContextualInteractionTarget {
  id: string;
  kind: InteractionActionKind;
  actionLabel: string;
  targetName: string;
  malayalamName?: string;
  distanceMeters: number;
}

export interface NearbyNpcCandidate {
  id: string;
  label: string;
  variant?: string;
  distanceMeters: number;
}

export interface NearbyVehicleCandidate {
  id: string;
  displayName: string;
  distanceMeters: number;
  canEnter: boolean;
  reason?: string;
}

export interface NearbyDeliveryPickupCandidate {
  orderId: string;
  restaurantName: string;
  malayalamName?: string;
  distanceMeters: number;
  isReady: boolean;
  prepRemainingSec?: number;
}

export interface NearbyDeliveryDropoffCandidate {
  orderId: string;
  placeLabel: string;
  customerName: string;
  distanceMeters: number;
}

export interface NearbyBenchCandidate {
  id: string;
  name: string;
  isBeachSunset: boolean;
  distanceMeters: number;
}

export interface NearbyVendorCandidate {
  id: string;
  name: string;
  malayalamName: string;
  specialty: string;
  distanceMeters: number;
}

export interface ResolveInteractionInput {
  nearbyBuilding: NearbyBuildingSummary | null;
  nearHome: boolean;
  homeDistanceMeters: number;
  nearbyNpc?: NearbyNpcCandidate | null;
  nearbyVehicle?: NearbyVehicleCandidate | null;
  nearbyDeliveryPickup?: NearbyDeliveryPickupCandidate | null;
  nearbyDeliveryDropoff?: NearbyDeliveryDropoffCandidate | null;
  isDriving?: boolean;
  isSeated?: boolean;
  seatedBenchName?: string | null;
  nearbyBench?: NearbyBenchCandidate | null;
  nearbyVendor?: NearbyVendorCandidate | null;
}

/**
 * Resolves the single highest-priority real contextual interaction available
 * near Arjun. Returns null when no valid target is within range so the HUD
 * never renders an unavailable interaction button.
 */
export function resolveContextualInteraction(
  input: ResolveInteractionInput,
): ContextualInteractionTarget | null {
  const {
    nearbyBuilding,
    nearHome,
    homeDistanceMeters,
    nearbyNpc,
    nearbyVehicle,
    nearbyDeliveryPickup,
    nearbyDeliveryDropoff,
    isDriving,
    isSeated,
    seatedBenchName,
    nearbyBench,
    nearbyVendor,
  } = input;

  if (isDriving) {
    return null;
  }

  if (isSeated) {
    return {
      id: 'seated_bench',
      kind: 'stand_up',
      actionLabel: 'Stand Up',
      targetName: seatedBenchName || 'Promenade Bench',
      distanceMeters: 0,
    };
  }

  if (nearbyDeliveryDropoff) {
    return {
      id: nearbyDeliveryDropoff.orderId,
      kind: 'deliver_order',
      actionLabel: 'Deliver Order',
      targetName: `${nearbyDeliveryDropoff.customerName} · ${nearbyDeliveryDropoff.placeLabel}`,
      distanceMeters: nearbyDeliveryDropoff.distanceMeters,
    };
  }

  if (nearbyDeliveryPickup && nearbyDeliveryPickup.isReady) {
    return {
      id: nearbyDeliveryPickup.orderId,
      kind: 'collect_order',
      actionLabel: 'Collect Order',
      targetName: nearbyDeliveryPickup.restaurantName,
      malayalamName: nearbyDeliveryPickup.malayalamName,
      distanceMeters: nearbyDeliveryPickup.distanceMeters,
    };
  }

  if (
    nearbyVehicle &&
    nearbyVehicle.canEnter &&
    (!nearbyBuilding || nearbyVehicle.distanceMeters <= nearbyBuilding.distanceMeters + 0.6)
  ) {
    return {
      id: nearbyVehicle.id,
      kind: 'enter_vehicle',
      actionLabel: 'Enter Vehicle',
      targetName: nearbyVehicle.displayName,
      distanceMeters: nearbyVehicle.distanceMeters,
    };
  }

  if (
    nearbyVendor &&
    (!nearbyBuilding || nearbyVendor.distanceMeters <= nearbyBuilding.distanceMeters + 0.5)
  ) {
    return {
      id: nearbyVendor.id,
      kind: 'use_shop',
      actionLabel: 'Visit Stall',
      targetName: nearbyVendor.name,
      malayalamName: nearbyVendor.malayalamName,
      distanceMeters: nearbyVendor.distanceMeters,
    };
  }

  if (
    nearbyBench &&
    (!nearbyBuilding || nearbyBench.distanceMeters <= nearbyBuilding.distanceMeters)
  ) {
    return {
      id: nearbyBench.id,
      kind: 'sit',
      actionLabel: nearbyBench.isBeachSunset ? 'Sit & Watch Sunset' : 'Sit on Bench',
      targetName: nearbyBench.name,
      distanceMeters: nearbyBench.distanceMeters,
    };
  }

  if (nearbyBuilding) {
    const isHome = nearbyBuilding.ownershipStatus === 'protagonist_home';
    const isTeaShop = nearbyBuilding.futureHooks.businessTag === 'chai_peedika_kerala';

    if (isTeaShop) {
      return {
        id: nearbyBuilding.id,
        kind: 'drink_tea',
        actionLabel: 'Drink Tea',
        targetName: nearbyBuilding.name,
        malayalamName: nearbyBuilding.malayalamName,
        distanceMeters: nearbyBuilding.distanceMeters,
      };
    }

    if (isHome) {
      return {
        id: nearbyBuilding.id,
        kind: 'enter_house',
        actionLabel: 'Enter House',
        targetName: nearbyBuilding.name,
        malayalamName: nearbyBuilding.malayalamName,
        distanceMeters: nearbyBuilding.distanceMeters,
      };
    }

    if (nearbyBuilding.category === 'commercial') {
      const isDiningArch =
        nearbyBuilding.archetype === 'restaurant' ||
        nearbyBuilding.archetype === 'bakery';
      if (nearbyBuilding.interiorEligible) {
        return {
          id: nearbyBuilding.id,
          kind: 'use_shop',
          actionLabel: 'Use Shop',
          targetName: nearbyBuilding.name,
          malayalamName: nearbyBuilding.malayalamName,
          distanceMeters: nearbyBuilding.distanceMeters,
        };
      }
      if (isDiningArch) {
        return {
          id: nearbyBuilding.id,
          kind: 'use_shop',
          actionLabel: 'Browse Menu',
          targetName: nearbyBuilding.name,
          malayalamName: nearbyBuilding.malayalamName,
          distanceMeters: nearbyBuilding.distanceMeters,
        };
      }
      return {
        id: nearbyBuilding.id,
        kind: 'open_door',
        actionLabel: 'Open Door',
        targetName: nearbyBuilding.name,
        malayalamName: nearbyBuilding.malayalamName,
        distanceMeters: nearbyBuilding.distanceMeters,
      };
    }

    if (nearbyBuilding.interiorEligible) {
      return {
        id: nearbyBuilding.id,
        kind: 'open_door',
        actionLabel: 'Open Door',
        targetName: nearbyBuilding.name,
        malayalamName: nearbyBuilding.malayalamName,
        distanceMeters: nearbyBuilding.distanceMeters,
      };
    }

    return {
      id: nearbyBuilding.id,
      kind: 'interact',
      actionLabel: 'Interact',
      targetName: nearbyBuilding.name,
      malayalamName: nearbyBuilding.malayalamName,
      distanceMeters: nearbyBuilding.distanceMeters,
    };
  }

  if (nearbyNpc && nearbyNpc.distanceMeters <= 2.6) {
    return {
      id: nearbyNpc.id,
      kind: 'talk',
      actionLabel: 'Talk',
      targetName: nearbyNpc.label,
      distanceMeters: Number(nearbyNpc.distanceMeters.toFixed(1)),
    };
  }

  if (nearHome && homeDistanceMeters <= 7.5) {
    return {
      id: 'bldg_arjun_residence',
      kind: 'enter_house',
      actionLabel: 'Enter House',
      targetName: 'West Hill Tharavadu',
      malayalamName: 'അർജുന്റെ വീട്',
      distanceMeters: homeDistanceMeters,
    };
  }

  return null;
}
