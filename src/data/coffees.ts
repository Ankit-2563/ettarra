export type RoastLevel = "Light Filter" | "Medium Omni" | "Dark Espresso";
export type BrewMethod =
  | "Pour-Over"
  | "Filter"
  | "Espresso"
  | "French Press"
  | "Moka Pot";
export type WeightGrams = 250 | 500 | 1000;
export type GrindOption =
  | "Whole Bean"
  | "Pour-Over"
  | "Espresso"
  | "French Press";

export interface RoastPoint {
  minute: number;
  tempC: number;
  phase: string;
}

export interface CoffeeProduct {
  id: string;
  slug: string;
  name: string;
  estate: string;
  region: string;
  elevation: string;
  process: string;
  varietal: string;
  roastLevel: RoastLevel;
  roastScore: 1 | 2 | 3 | 4 | 5;
  brewMethods: BrewMethod[];
  tastingNotes: [string, string, string];
  description: string;
  roastCurve: RoastPoint[];
  brewRecipe: {
    dose: string;
    water: string;
    tempC: string;
    time: string;
    ratio: string;
  };
  basePriceINR: number;
  image: string;
  imageAlt: string;
  batchLabel: string;
}

export const WEIGHT_OPTIONS: { grams: WeightGrams; label: string; multiplier: number }[] = [
  { grams: 250, label: "250g", multiplier: 1 },
  { grams: 500, label: "500g", multiplier: 1.85 },
  { grams: 1000, label: "1kg", multiplier: 3.45 },
];

export const GRIND_OPTIONS: GrindOption[] = [
  "Whole Bean",
  "Pour-Over",
  "Espresso",
  "French Press",
];

export function calculatePriceINR(basePriceINR: number, grams: WeightGrams): number {
  const option = WEIGHT_OPTIONS.find((w) => w.grams === grams) ?? WEIGHT_OPTIONS[0];
  return Math.round((basePriceINR * option.multiplier) / 10) * 10;
}

export const COFFEES: CoffeeProduct[] = [
  {
    id: "kodai-shroom",
    slug: "kodai-shroom",
    name: "Kodai Shroom",
    estate: "Kodaikanal High-Range",
    region: "Kodaikanal, Tamil Nadu",
    elevation: "900m",
    process: "Washed",
    varietal: "SLN 795",
    roastLevel: "Light Filter",
    roastScore: 2,
    brewMethods: ["Pour-Over", "Filter"],
    tastingNotes: ["Plum", "Orange", "Dragon Fruit"],
    description:
      "Washed high-range arabica with bright stone-fruit acidity, juicy blood-orange sweetness, and a clean tropical finish.",
    roastCurve: [
      { minute: 0, tempC: 192, phase: "Charge" },
      { minute: 2, tempC: 104, phase: "Turning" },
      { minute: 5, tempC: 156, phase: "Maillard" },
      { minute: 8, tempC: 194, phase: "First crack" },
      { minute: 9.5, tempC: 204, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "15g",
      water: "250ml",
      tempC: "93°C",
      time: "2:45",
      ratio: "1:16.5",
    },
    basePriceINR: 640,
    image: "/images/product/kodai-shroom.avif",
    imageAlt: "Ettarra Kodai Shroom Kaapi coffee pouch",
    batchLabel: "Micro-lot",
  },
  {
    id: "baba-budan-peak",
    slug: "baba-budan-peak",
    name: "Baba Budan Peak",
    estate: "Bababudangiri Ridge",
    region: "Chikmagalur, Karnataka",
    elevation: "1,480m",
    process: "Washed",
    varietal: "Red Catuai",
    roastLevel: "Medium Omni",
    roastScore: 3,
    brewMethods: ["Pour-Over", "Filter", "Espresso"],
    tastingNotes: ["Stone fruit", "Caramel", "Toasted almond"],
    description:
      "Grown under silver-oak canopy on the Bababudangiri ridge. Balanced sweetness built for both morning pour-over and crisp espresso.",
    roastCurve: [
      { minute: 0, tempC: 196, phase: "Charge" },
      { minute: 2, tempC: 108, phase: "Turning" },
      { minute: 5.5, tempC: 162, phase: "Maillard" },
      { minute: 8.5, tempC: 196, phase: "First crack" },
      { minute: 10.5, tempC: 209, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "18g",
      water: "270ml",
      tempC: "92°C",
      time: "3:00",
      ratio: "1:15",
    },
    basePriceINR: 660,
    image: "/images/product/baba-budan-peak.avif",
    imageAlt: "Ettarra Baba Budan Peak coffee pouch",
    batchLabel: "Best seller",
  },
  {
    id: "anna-filter-kaapi",
    slug: "anna-filter-kaapi",
    name: "Anna Filter Kaapi",
    estate: "Coorg & Chikmagalur",
    region: "Western Ghats, Karnataka",
    elevation: "1,350m",
    process: "Pulped Natural",
    varietal: "Kent & S795",
    roastLevel: "Dark Espresso",
    roastScore: 4,
    brewMethods: ["Espresso", "Filter", "Moka Pot", "French Press"],
    tastingNotes: ["Dark cacao", "Jaggery", "Roasted hazelnut"],
    description:
      "Our signature South Indian filter and espresso roast. Rich caramelized jaggery body with lingering dark chocolate depth.",
    roastCurve: [
      { minute: 0, tempC: 202, phase: "Charge" },
      { minute: 2, tempC: 112, phase: "Turning" },
      { minute: 6, tempC: 168, phase: "Maillard" },
      { minute: 9, tempC: 199, phase: "First crack" },
      { minute: 11.5, tempC: 217, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "18.5g",
      water: "37g yield",
      tempC: "93°C",
      time: "0:29",
      ratio: "1:2",
    },
    basePriceINR: 580,
    image: "/images/product/anna-filter-kaapi.avif",
    imageAlt: "Ettarra Anna Filter Kaapi coffee bag",
    batchLabel: "House staple",
  },
  {
    id: "ratnagiri-lot-42",
    slug: "ratnagiri-lot-42",
    name: "Ratnagiri Lot 42",
    estate: "Ratnagiri Estate",
    region: "Chikmagalur, Karnataka",
    elevation: "1,420m",
    process: "Washed",
    varietal: "Red Catuai",
    roastLevel: "Light Filter",
    roastScore: 2,
    brewMethods: ["Pour-Over", "Filter"],
    tastingNotes: ["Mandarin zest", "Wild honey", "Jasmine"],
    description:
      "Fermented for 36 hours before slow patio drying. Clean citrus acidity with a delicate floral, tea-like finish.",
    roastCurve: [
      { minute: 0, tempC: 191, phase: "Charge" },
      { minute: 2, tempC: 103, phase: "Turning" },
      { minute: 5, tempC: 154, phase: "Maillard" },
      { minute: 8, tempC: 193, phase: "First crack" },
      { minute: 9.4, tempC: 203, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "15g",
      water: "240ml",
      tempC: "94°C",
      time: "2:35",
      ratio: "1:16",
    },
    basePriceINR: 640,
    image: "/images/product/baba-budan-peak.avif",
    imageAlt: "Ettarra Ratnagiri Lot 42 coffee pouch",
    batchLabel: "Tuesday roast",
  },
  {
    id: "araku-highlands-natural",
    slug: "araku-highlands-natural",
    name: "Araku Highlands",
    estate: "Paderu Collective",
    region: "Araku Valley, Andhra Pradesh",
    elevation: "1,250m",
    process: "Sun-dried Natural",
    varietal: "Selection 9",
    roastLevel: "Medium Omni",
    roastScore: 3,
    brewMethods: ["Pour-Over", "Filter", "Espresso"],
    tastingNotes: ["Ripe fig", "Toasted almond", "Cane sugar"],
    description:
      "Whole cherries dried on raised bamboo beds for 22 days in the Eastern Ghats. Syrupy sweetness for filter or espresso.",
    roastCurve: [
      { minute: 0, tempC: 195, phase: "Charge" },
      { minute: 2, tempC: 107, phase: "Turning" },
      { minute: 5.5, tempC: 161, phase: "Maillard" },
      { minute: 8.6, tempC: 196, phase: "First crack" },
      { minute: 10.6, tempC: 210, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "18g",
      water: "270ml",
      tempC: "92°C",
      time: "3:00",
      ratio: "1:15",
    },
    basePriceINR: 680,
    image: "/images/product/kodai-shroom.avif",
    imageAlt: "Ettarra Araku Highlands coffee pouch",
    batchLabel: "New harvest",
  },
  {
    id: "balmaadi-wild-espresso",
    slug: "balmaadi-wild-espresso",
    name: "Balmaadi Espresso",
    estate: "Balmaadi Estate",
    region: "Nilgiris, Tamil Nadu",
    elevation: "1,600m",
    process: "Biodynamic Natural",
    varietal: "Kent & S795",
    roastLevel: "Dark Espresso",
    roastScore: 4,
    brewMethods: ["Espresso", "Moka Pot", "French Press"],
    tastingNotes: ["Baker's chocolate", "Molasses", "Walnut"],
    description:
      "Cultivated biodynamically at high altitude in the Nilgiri biosphere. Dense crema, low bitterness, and rich cacao depth.",
    roastCurve: [
      { minute: 0, tempC: 198, phase: "Charge" },
      { minute: 2.2, tempC: 110, phase: "Turning" },
      { minute: 6.2, tempC: 166, phase: "Maillard" },
      { minute: 9.2, tempC: 198, phase: "First crack" },
      { minute: 11.8, tempC: 215, phase: "Drop" },
    ],
    brewRecipe: {
      dose: "18.5g",
      water: "37g yield",
      tempC: "93°C",
      time: "0:29",
      ratio: "1:2",
    },
    basePriceINR: 620,
    image: "/images/product/anna-filter-kaapi.avif",
    imageAlt: "Ettarra Balmaadi Espresso coffee pouch",
    batchLabel: "Espresso",
  },
];

export interface EstateProfile {
  id: string;
  name: string;
  region: string;
  coordinates: string;
  elevation: string;
  harvestWindow: string;
  canopy: string;
  story: string;
  featuredCoffeeId: string;
}

export const ESTATES: EstateProfile[] = [
  {
    id: "ratnagiri",
    name: "Ratnagiri Estate",
    region: "Chikmagalur, Karnataka",
    coordinates: "13°23'N 75°43'E",
    elevation: "1,350 – 1,480 MASL",
    harvestWindow: "December – February",
    canopy: "Silver oak, pepper vine & cardamom",
    story:
      "Positioned on the eastern slopes of the Bababudangiri hills, Ratnagiri separates each picking by Brix sugar reading so only deep-crimson cherries enter fermentation tanks.",
    featuredCoffeeId: "baba-budan-peak",
  },
  {
    id: "araku",
    name: "Paderu Highlands",
    region: "Araku Valley, Andhra Pradesh",
    coordinates: "18°04'N 82°39'E",
    elevation: "1,150 – 1,300 MASL",
    harvestWindow: "January – March",
    canopy: "Jackfruit, mango & native forest",
    story:
      "Smallholder tribal plots farmed without synthetic inputs. Cool valley nights slow cherry maturation, concentrating natural sugars ideal for raised-bed natural drying.",
    featuredCoffeeId: "araku-highlands-natural",
  },
  {
    id: "balmaadi",
    name: "Balmaadi Estate",
    region: "Nilgiris, Tamil Nadu",
    coordinates: "11°28'N 76°29'E",
    elevation: "1,550 – 1,650 MASL",
    harvestWindow: "November – January",
    canopy: "Wild shola forest & shade trees",
    story:
      "Bordering the Mudumalai reserve, Balmaadi's high-altitude volcanic loam produces dense, slow-ripening beans that carry deep cacao structure under drum roasting.",
    featuredCoffeeId: "balmaadi-wild-espresso",
  },
];

export const ROAST_STAGES = [
  {
    title: "Moisture & density check",
    detail:
      "Every green sack is sampled for water activity (0.52–0.58 aw) and screen density before entering the hopper, letting us set charge temperature to the bean's thermal mass.",
    metric: "11.2% target moisture",
  },
  {
    title: "Cast-iron drum conduction",
    detail:
      "We roast in 12kg batches on a heavy cast-iron drum, prioritizing steady convective airflow through the Maillard phase so sweetness develops without scorching chaff.",
    metric: "194°C – 217°C drop range",
  },
  {
    title: "Rested 48 hours & cupped",
    detail:
      "Each batch is color-measured, rested for degassing, and blind-cupped on the bar before sealing in nitrogen-flushed, one-way valve pouches for Tuesday and Friday dispatch.",
    metric: "48h degas & QC",
  },
];
