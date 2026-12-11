import type { products } from "@/lib/db/schema";

type CatalogSeed = Omit<typeof products.$inferInsert, "id" | "createdAt" | "updatedAt">;

const RETAIL_PRICE_PER_CAN_CENTS = 365_000;
const WHOLESALE_PRICE_PER_CAN_CENTS = 262_500;
const CAN_VOLUME_ML = 269;

const sharedPricing = {
  retailPriceCents: RETAIL_PRICE_PER_CAN_CENTS,
  wholesalePriceCents: WHOLESALE_PRICE_PER_CAN_CENTS,
  volumeMl: CAN_VOLUME_ML,
};

export const SEED_CATALOG: readonly CatalogSeed[] = [
  {
    slug: "negro-clasico",
    name: "Negro Clásico",
    description: "Cold brew clásico: café de especialidad infusionado en frío, negro y sin azúcares.",
    caffeineMg: 170,
        stockUnits: 2_400,
    ...sharedPricing,
  },
  {
    slug: "latte-proteico",
    name: "Latte Proteico",
    description: "Cold brew con proteína, la última incorporación de la línea.",
    caffeineMg: 142,
        stockUnits: 30,
    ...sharedPricing,
  },
  {
    slug: "cafe-tonica",
    name: "Café Tónica",
    description: "Cold brew con agua tónica, levemente gasificado.",
    caffeineMg: 75,
        stockUnits: 1_500,
    ...sharedPricing,
  },
  {
    slug: "negro-vainilla",
    name: "Negro Vainilla",
    description: "Café negro infusionado en frío con vainilla natural. Sin taurina.",
    caffeineMg: 162,
        stockUnits: 1_800,
    ...sharedPricing,
  },
  {
    slug: "latte-caramelo",
    name: "Latte Caramelo",
    description: "Cold brew con leche de avena y caramelo.",
    caffeineMg: 142,
        stockUnits: 2_100,
    ...sharedPricing,
  },
  {
    slug: "latte-cacao",
    name: "Latte Cacao",
    description: "Cold brew con leche y cacao.",
    caffeineMg: 142,
        stockUnits: 1_200,
    ...sharedPricing,
  },
];
