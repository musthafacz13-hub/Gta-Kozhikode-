import type {
  InteractiveBenchSpec,
  KozhikodeLandmarkSpec,
  LifestyleActivityId,
  LocalFavorSpec,
  ShopMenuItem,
  StreetVendorSpec,
  VehicleUpgradeId,
} from '../types.ts';

export const KOZHIKODE_LANDMARKS: KozhikodeLandmarkSpec[] = [
  {
    id: 'landmark_kozhikode_beach',
    name: 'Kozhikode Beach & Golden Sands',
    malayalamName: 'കോഴിക്കോട് ബീച്ച്',
    districtLabel: 'Kozhikode Beach',
    description: 'Walkable Arabian Sea shoreline, seawall promenade, and sunset horizon.',
    worldX: -76,
    worldZ: 0,
    discoveryRadiusMeters: 28,
  },
  {
    id: 'landmark_lighthouse',
    name: 'Kozhikode Lighthouse',
    malayalamName: 'കോഴിക്കോട് ലൈറ്റ് ഹൗസ്',
    districtLabel: 'Beach Promenade',
    description: 'Historic red-and-cream coastal tower guiding ships along the Malabar coast.',
    worldX: -66.5,
    worldZ: -32,
    discoveryRadiusMeters: 18,
  },
  {
    id: 'landmark_old_sea_pier',
    name: 'South Beach Old Sea Pier',
    malayalamName: 'പഴയ കടൽപ്പാലം',
    districtLabel: 'South Beach',
    description: 'Weathered timber promenade pier extending out over Arabian Sea swells.',
    worldX: -78,
    worldZ: 118,
    discoveryRadiusMeters: 24,
  },
  {
    id: 'landmark_mananchira_tank',
    name: 'Mananchira Square & Laterite Tank',
    malayalamName: 'മാനാഞ്ചിറ സ്ക്വയർ',
    districtLabel: 'Mananchira',
    description: 'Tranquil laterite-rimmed civic pond framed by shady benches and heritage facades.',
    worldX: 0,
    worldZ: 0,
    discoveryRadiusMeters: 28,
  },
  {
    id: 'landmark_sm_street',
    name: 'S.M. Street (Mittayi Theruvu)',
    malayalamName: 'മിഠായി തെരുവ്',
    districtLabel: 'S.M. Street',
    description: 'Iconic Kozhikode halwa, bakery, spice, and banana chip market arcade.',
    worldX: -2,
    worldZ: 58,
    discoveryRadiusMeters: 24,
  },
  {
    id: 'landmark_railway_station',
    name: 'Kozhikode Railway Station (CLT)',
    malayalamName: 'കോഴിക്കോട് റെയിൽവേ സ്റ്റേഷൻ',
    districtLabel: 'Station / Kallai',
    description: 'Bustling Malabar rail junction with express parcel tea & snack counter.',
    worldX: 0,
    worldZ: 158,
    discoveryRadiusMeters: 24,
  },
  {
    id: 'landmark_west_hill_home',
    name: 'West Hill Tharavadu Courtyard',
    malayalamName: 'വെസ്റ്റ് ഹിൽ തറവാട്',
    districtLabel: 'West Hill',
    description: 'Arjun’s welcoming tiled-roof family home & starting courtyard.',
    worldX: -14,
    worldZ: -138,
    discoveryRadiusMeters: 20,
  },
  {
    id: 'landmark_mavoor_road',
    name: 'Mavoor Road Commercial Hub',
    malayalamName: 'മാവൂർ റോഡ്',
    districtLabel: 'Mavoor Road',
    description: 'Lively shopping boulevard and legendary Malabar eateries.',
    worldX: 68,
    worldZ: -24,
    discoveryRadiusMeters: 24,
  },
  {
    id: 'landmark_palayam_market',
    name: 'Palayam Civic Market',
    malayalamName: 'പാളയം മാർക്കറ്റ്',
    districtLabel: 'Palayam',
    description: 'Colourful bus stand, produce stalls, and spice traders.',
    worldX: 82,
    worldZ: 82,
    discoveryRadiusMeters: 24,
  },
  {
    id: 'landmark_medical_college',
    name: 'Kozhikode Medical College Junction',
    malayalamName: 'മെഡിക്കൽ കോളേജ്',
    districtLabel: 'Medical College',
    description: 'Hillside teaching hospital campus and student chai kiosks.',
    worldX: 685,
    worldZ: 222,
    discoveryRadiusMeters: 34,
  },
];

export const INTERACTIVE_BENCHES: InteractiveBenchSpec[] = [
  {
    id: 'bench_beach_north',
    name: 'Kozhikode Beach Sunset Bench (North)',
    areaLabel: 'Kozhikode Beach',
    x: -66.5,
    z: -16,
    seatX: -66.6,
    seatZ: -16,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_beach_mid',
    name: 'Kozhikode Beach Promenade Bench',
    areaLabel: 'Kozhikode Beach',
    x: -66.5,
    z: 4,
    seatX: -66.6,
    seatZ: 4,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_beach_south',
    name: 'Kozhikode Beach Sunset Bench (South)',
    areaLabel: 'Kozhikode Beach',
    x: -66.5,
    z: 22,
    seatX: -66.6,
    seatZ: 22,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_pier_north',
    name: 'Old Sea Pier Sunset Bench',
    areaLabel: 'South Beach Pier',
    x: -66.5,
    z: 108,
    seatX: -66.6,
    seatZ: 108,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_pier_south',
    name: 'South Beach Horizon Bench',
    areaLabel: 'South Beach Pier',
    x: -66.5,
    z: 128,
    seatX: -66.6,
    seatZ: 128,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_beach_vellayil',
    name: 'Vellayil Coastal Seating',
    areaLabel: 'North Beach',
    x: -66.5,
    z: -96,
    seatX: -66.6,
    seatZ: -96,
    seatHeading: -Math.PI / 2,
    isBeachSunset: true,
  },
  {
    id: 'bench_mananchira_east_n',
    name: 'Mananchira Tank Park Bench (East)',
    areaLabel: 'Mananchira Square',
    x: 22.5,
    z: -8,
    seatX: 22.3,
    seatZ: -8,
    seatHeading: -Math.PI / 2,
    isBeachSunset: false,
  },
  {
    id: 'bench_mananchira_east_s',
    name: 'Mananchira Shade Bench',
    areaLabel: 'Mananchira Square',
    x: 22.5,
    z: 8,
    seatX: 22.3,
    seatZ: 8,
    seatHeading: -Math.PI / 2,
    isBeachSunset: false,
  },
  {
    id: 'bench_mananchira_west',
    name: 'Mananchira West Promenade Bench',
    areaLabel: 'Mananchira Square',
    x: -22.5,
    z: -8,
    seatX: -22.3,
    seatZ: -8,
    seatHeading: Math.PI / 2,
    isBeachSunset: false,
  },
  {
    id: 'bench_station_forecourt',
    name: 'Railway Station Waiting Bench',
    areaLabel: 'CLT Station',
    x: 4,
    z: 142,
    seatX: 4,
    seatZ: 142,
    seatHeading: 0,
    isBeachSunset: false,
  },
];

export const STREET_VENDORS_CATALOG: StreetVendorSpec[] = [
  {
    id: 'vendor_beach_ice_orathi',
    name: 'Beach Ice Orathi & Peanuts Cart',
    malayalamName: 'ബീച്ച് ഐസ് ഒരതി വണ്ടി',
    areaLabel: 'Kozhikode Beach Promenade',
    specialty: 'Shaved Ice & Hot Boiled Peanuts',
    x: -64.2,
    z: -2,
    rotY: -Math.PI / 2,
    canopyColor: 0x0284c7,
    items: [
      {
        id: 'v_ice_orathi',
        name: 'Kokum & Nannari Ice Orathi',
        malayalamName: 'നന്നാറി ഐസ് ഒരതി',
        priceInr: 25,
        category: 'sweet',
        satisfactionNote: 'Crushed ice topped with spicy-tangy kokum syrup and sea breeze bliss.',
      },
      {
        id: 'v_beach_peanuts',
        name: 'Salted Masala Boiled Peanuts',
        malayalamName: 'ഉപ്പിട്ട കപ്പലണ്ടി',
        priceInr: 20,
        category: 'snack',
        satisfactionNote: 'Warm paper cone of steamed Kozhikode beach peanuts.',
      },
      {
        id: 'v_uppilittathu',
        name: 'Mango & Gooseberry Uppilittathu',
        malayalamName: 'മാങ്ങ ഉപ്പിലിട്ടത്',
        priceInr: 30,
        category: 'snack',
        satisfactionNote: 'Crisp pickled green mango spiced with bird’s-eye chilli.',
      },
    ],
  },
  {
    id: 'vendor_beach_kallummakkaya',
    name: 'Arabian Sea Kallummakkaya Cart',
    malayalamName: 'കല്ലുമ്മക്കായ & സുലൈമാനി',
    areaLabel: 'South Beach Horizon',
    specialty: 'Fried Stuffed Mussels & Sulaimani',
    x: -64.2,
    z: 28,
    rotY: -Math.PI / 2,
    canopyColor: 0xb45309,
    items: [
      {
        id: 'v_arikkadukka',
        name: 'Arikkadukka (2 pcs)',
        malayalamName: 'അരിക്കടുക്ക',
        priceInr: 65,
        category: 'snack',
        satisfactionNote: 'Crispy rice-stuffed Tellicherry mussels fried golden on the spot.',
      },
      {
        id: 'v_coastal_sulaimani',
        name: 'Spiced Cardamom Sulaimani',
        malayalamName: 'ഏലക്കായ സുലൈമാനി',
        priceInr: 20,
        category: 'tea',
        satisfactionNote: 'Aromatic black tea with fresh lime & crushed cardamom.',
      },
      {
        id: 'v_masala_corn',
        name: 'Roasted Chilli-Lime Corn',
        malayalamName: 'മസാല ചോളം',
        priceInr: 35,
        category: 'snack',
        satisfactionNote: 'Charred sweet corn rubbed with sea salt and Malabar lime.',
      },
    ],
  },
  {
    id: 'vendor_sm_halwa_chips',
    name: 'Mittayi Theruvu Chips & Halwa Cart',
    malayalamName: 'മിഠായി തെരുവ് ഹൽവ വണ്ടി',
    areaLabel: 'S.M. Street Bazaar',
    specialty: 'Warm Banana Chips & Halwa Slices',
    x: 4.2,
    z: 68,
    rotY: -Math.PI / 2,
    canopyColor: 0xd97706,
    items: [
      {
        id: 'v_sm_halwa_slice',
        name: 'Black Kozhikode Halwa Slice',
        malayalamName: 'കറുത്ത കോഴിക്കോട് ഹൽവ',
        priceInr: 45,
        category: 'sweet',
        satisfactionNote: 'Glossy, warm coconut-oil and jaggery Kozhikode halwa.',
      },
      {
        id: 'v_sm_nendran_chips',
        name: 'Crisp Nendran Banana Chips (150g)',
        malayalamName: 'നേന്ത്രക്കായ ഉപ്പേരി',
        priceInr: 55,
        category: 'snack',
        satisfactionNote: 'Crackling turmeric-kissed chips fried fresh in pure coconut oil.',
      },
      {
        id: 'v_sm_rose_milk',
        name: 'Chilled Mittayi Rose Milk',
        malayalamName: 'തണുത്ത റോസ് മിൽക്ക്',
        priceInr: 35,
        category: 'drink',
        satisfactionNote: 'Classic fragrant pink rose milk with basil seeds.',
      },
    ],
  },
  {
    id: 'vendor_mananchira_sarbath',
    name: 'Mananchira Nannari Sarbath Cart',
    malayalamName: 'മാനാഞ്ചിറ നന്നാറി സർബത്ത്',
    areaLabel: 'Mananchira Corner',
    specialty: 'Nannari Paal Sarbath & Evening Tea',
    x: 24.5,
    z: -24,
    rotY: -Math.PI * 0.75,
    canopyColor: 0x0f766e,
    items: [
      {
        id: 'v_paal_sarbath',
        name: 'Nannari Paal Sarbath',
        malayalamName: 'നന്നാറി പാൽ സർബത്ത്',
        priceInr: 30,
        category: 'drink',
        satisfactionNote: 'Cooling herbal sarsaparilla syrup poured into chilled frothy milk.',
      },
      {
        id: 'v_sugiyan_tea',
        name: 'Hot Ginger Chai & Sugiyan Pair',
        malayalamName: 'ഇഞ്ചി ചായ & സുഖിയൻ',
        priceInr: 35,
        category: 'tea',
        satisfactionNote: 'Sweet green-gram dumplings paired with brisk Kerala milk tea.',
      },
      {
        id: 'v_nellikka',
        name: 'Brined Nellikkai (Gooseberries)',
        malayalamName: 'നെല്ലിക്ക ഉപ്പിലിട്ടത്',
        priceInr: 20,
        category: 'snack',
        satisfactionNote: 'Refreshing salted gooseberries popular around Mananchira lawns.',
      },
    ],
  },
];

export const DEFAULT_CHAI_PEEDIKA_ITEMS: ShopMenuItem[] = [
  {
    id: 'chai_meter',
    name: 'Samovar Meter Chai',
    malayalamName: 'മീറ്റർ ചായ',
    priceInr: 15,
    category: 'tea',
    satisfactionNote: 'Pulled high between steel tumblers for thick golden foam.',
  },
  {
    id: 'chai_pazham_pori',
    name: 'Pazham Pori (2 pcs)',
    malayalamName: 'പഴം പൊരി',
    priceInr: 30,
    category: 'snack',
    satisfactionNote: 'Ripe Nendran banana fritters crisp out of the kadai.',
  },
  {
    id: 'chai_parippu_vada',
    name: 'Hot Parippu Vada & Sulaimani',
    malayalamName: 'പരിപ്പ് വട & സുലൈമാനി',
    priceInr: 35,
    category: 'tea',
    satisfactionNote: 'Crunchy lentil fritters balanced with warm spiced black tea.',
  },
  {
    id: 'chai_unnakaya',
    name: 'Malabar Unnakaya',
    malayalamName: 'ഉന്നക്കായ',
    priceInr: 40,
    category: 'sweet',
    satisfactionNote: 'Spiced coconut-egg stuffed plantain spindle.',
  },
];

export interface VehicleUpgradeSpec {
  id: VehicleUpgradeId;
  name: string;
  shortLabel: string;
  description: string;
  costInr: number;
  speedMultiplier: number;
  accelMultiplier: number;
  brakeMultiplier: number;
  gripMultiplier: number;
  offroadMultiplier: number;
}

export const VEHICLE_UPGRADES_CATALOG: VehicleUpgradeSpec[] = [
  {
    id: 'engine_tune',
    name: 'Smooth City Engine Tune',
    shortLabel: 'Engine +15%',
    description: 'Refined carburetor/ECU calibration (+14% top speed & +16% pickup).',
    costInr: 400,
    speedMultiplier: 1.14,
    accelMultiplier: 1.16,
    brakeMultiplier: 1.0,
    gripMultiplier: 1.0,
    offroadMultiplier: 1.0,
  },
  {
    id: 'coastal_grip_tires',
    name: 'Coastal Monsoon Grip Tires',
    shortLabel: 'Grip +25%',
    description: 'Deep rain sipes for wet tarmac, laterite lanes & sandy turns (+25% tire grip).',
    costInr: 320,
    speedMultiplier: 1.0,
    accelMultiplier: 1.04,
    brakeMultiplier: 1.08,
    gripMultiplier: 1.25,
    offroadMultiplier: 1.22,
  },
  {
    id: 'comfort_suspension',
    name: 'Lush Comfort Brakes & Shocks',
    shortLabel: 'Brakes +20%',
    description: 'Softer curb damping and confident progressive stopping power.',
    costInr: 350,
    speedMultiplier: 1.0,
    accelMultiplier: 1.0,
    brakeMultiplier: 1.2,
    gripMultiplier: 1.06,
    offroadMultiplier: 1.1,
  },
];

export const LIFESTYLE_ACTIVITY_LABELS: Array<{
  id: LifestyleActivityId;
  title: string;
  subtitle: string;
}> = [
  { id: 'walk_kozhikode_beach', title: 'Stroll Golden Beach Sands', subtitle: 'Walk down seawall steps onto Kozhikode Beach' },
  { id: 'sit_on_bench', title: 'Rest on a City Bench', subtitle: 'Take a mindful pause at any promenade or park bench' },
  { id: 'watch_beach_sunset', title: 'Watch Arabian Sea Sunset', subtitle: 'Relax on a Beach bench gazing west over the waves' },
  { id: 'visit_chai_peedika', title: 'Sip Meter Chai at a Peedika', subtitle: 'Order hot tea & pazham pori at a local tea shop' },
  { id: 'dine_at_restaurant', title: 'Dine at a Kozhikode Eatery', subtitle: 'Enjoy local biryani or Malabar meals in person' },
  { id: 'explore_bakery', title: 'Visit a Kozhikode Bakery', subtitle: 'Sample fresh halwa & baked snacks' },
  { id: 'visit_street_vendor', title: 'Buy from a Street Cart', subtitle: 'Try ice orathi, kallummakkaya, or nannari sarbath' },
  { id: 'complete_local_favor', title: 'Help a Neighbour', subtitle: 'Complete an optional local community favour' },
  { id: 'upgrade_vehicle', title: 'Tune Your Ride', subtitle: 'Unlock a per-vehicle upgrade in the Garage' },
];

export const LOCAL_FAVORS_CATALOG: LocalFavorSpec[] = [
  {
    id: 'favor_beach_sulaimani',
    npcId: 'favor_npc_mooppan',
    npcName: 'Kunhammed Mooppan',
    npcRole: 'Beach Walk Regular',
    areaLabel: 'Kozhikode Beach',
    promptLine:
      'Ah Arjun, the evening breeze by the sands makes you crave a cardamom sulaimani! Could you pick one up from Beach Sulaimani Tea nearby and meet me on the promenade?',
    completionLine:
      'Nothing compares to hot sulaimani by the Arabian Sea! Thank you, mone — keep this for your trouble.',
    requiredItemLabel: 'Pick up Sulaimani at Beach Sulaimani Tea',
    rewardInr: 120,
    reputationBonus: 25,
    targetX: -51,
    targetZ: -12,
    targetPlaceName: 'Beach Sulaimani Tea',
    completionX: -64,
    completionZ: 4,
    completionPlaceName: 'Kozhikode Beach Promenade',
  },
  {
    id: 'favor_sm_halwa_box',
    npcId: 'favor_npc_radha',
    npcName: 'Radha Chechi',
    npcRole: 'Mananchira Neighbour',
    areaLabel: 'Mananchira · S.M. Street',
    promptLine:
      'Guests just arrived from Thrissur! Could you check the S.M. Street Chips & Halwa Cart and bring a fresh packet back to the Mananchira East Bus Stop?',
    completionLine:
      'Still warm from Mittayi Theruvu! Our guests are going to love this. Here is something for your ride.',
    requiredItemLabel: 'Visit Mittayi Theruvu Halwa Cart',
    rewardInr: 160,
    reputationBonus: 30,
    targetX: 4.2,
    targetZ: 68,
    targetPlaceName: 'Mittayi Theruvu Chips & Halwa Cart',
    completionX: 25,
    completionZ: -12,
    completionPlaceName: 'Mananchira East Bus Stop',
  },
  {
    id: 'favor_lighthouse_snack',
    npcId: 'favor_npc_salim',
    npcName: 'Salim Ikka',
    npcRole: 'Lighthouse Caretaker',
    areaLabel: 'South Beach · Lighthouse',
    promptLine:
      'Sunset shifts are long at the Kozhikode Lighthouse. Grab a warm snack packet from Arabian Sea Snacks and drop by the Lighthouse base!',
    completionLine:
      'You made golden hour even brighter, Arjun! Safe roads all evening.',
    requiredItemLabel: 'Visit Arabian Sea Snacks',
    rewardInr: 140,
    reputationBonus: 25,
    targetX: -51,
    targetZ: 14,
    targetPlaceName: 'Arabian Sea Snacks',
    completionX: -63,
    completionZ: -32,
    completionPlaceName: 'Kozhikode Lighthouse',
  },
  {
    id: 'favor_station_chai',
    npcId: 'favor_npc_harish',
    npcName: 'Harish Ettan',
    npcRole: 'CLT Station Porter',
    areaLabel: 'Station · Mavoor Rd',
    promptLine:
      'The Malabar Express is pulling in soon! Could you bring ginger chai from the Mananchira Tea House to the Railway Station bench?',
    completionLine:
      'Right before the platform rush! Kozhikode always looks out for its own — thank you!',
    requiredItemLabel: 'Check Mananchira Corner Tea',
    rewardInr: 180,
    reputationBonus: 35,
    targetX: 46,
    targetZ: -46,
    targetPlaceName: 'Mananchira Corner Chai Peedika',
    completionX: 4,
    completionZ: 140,
    completionPlaceName: 'Kozhikode Railway Station Forecourt',
  },
];

export function findNearestInteractiveBench(
  x: number,
  z: number,
  maxDistanceMeters = 2.8,
): { bench: InteractiveBenchSpec; distanceMeters: number } | null {
  let best: InteractiveBenchSpec | null = null;
  let bestDist = maxDistanceMeters;
  for (let i = 0; i < INTERACTIVE_BENCHES.length; i++) {
    const bench = INTERACTIVE_BENCHES[i];
    const d = Math.hypot(x - bench.x, z - bench.z);
    if (d <= bestDist) {
      bestDist = d;
      best = bench;
    }
  }
  return best ? { bench: best, distanceMeters: Number(bestDist.toFixed(1)) } : null;
}

export function findNearestStreetVendor(
  x: number,
  z: number,
  maxDistanceMeters = 3.8,
): { vendor: StreetVendorSpec; distanceMeters: number } | null {
  let best: StreetVendorSpec | null = null;
  let bestDist = maxDistanceMeters;
  for (let i = 0; i < STREET_VENDORS_CATALOG.length; i++) {
    const v = STREET_VENDORS_CATALOG[i];
    const d = Math.hypot(x - v.x, z - v.z);
    if (d <= bestDist) {
      bestDist = d;
      best = v;
    }
  }
  return best ? { vendor: best, distanceMeters: Number(bestDist.toFixed(1)) } : null;
}

export function pickFavorOfferForDistrict(
  districtName: string,
  completedFavors: ReadonlyArray<string>,
): LocalFavorSpec | null {
  const remaining = LOCAL_FAVORS_CATALOG.filter((f) => !completedFavors.includes(f.id));
  if (remaining.length === 0) return null;
  const lower = districtName.toLowerCase();
  const match = remaining.find((f) =>
    f.areaLabel.toLowerCase().includes(lower.split(' ')[0] ?? ''),
  );
  return match ?? remaining[0];
}
