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

export const DESEADO_CATALOG: readonly CatalogSeed[] = [
  {
    slug: "original",
    name: "Original",
    description: "Cold brew clásico: café de especialidad infusionado en frío, negro y sin azúcares.",
    caffeineMg: 170,
    imageUrl: "/productos/original.webp",
    stockUnits: 2_400,
    ...sharedPricing,
  },
  {
    slug: "protein-latte",
    name: "Protein Latte",
    description: "Cold brew con proteína, la última incorporación de la línea.",
    caffeineMg: 142,
    imageUrl: "/productos/caramel-latte.webp",
    stockUnits: 30,
    ...sharedPricing,
  },
  {
    slug: "tonic",
    name: "Tonic",
    description: "Cold brew con agua tónica, levemente gasificado.",
    caffeineMg: 75,
    imageUrl: "/productos/tonic.webp",
    stockUnits: 1_500,
    ...sharedPricing,
  },
  {
    slug: "vaini-black",
    name: "Vaini Black",
    description: "Café negro infusionado en frío con vainilla natural. Sin taurina.",
    caffeineMg: 162,
    imageUrl: "/productos/vaini-black.webp",
    stockUnits: 1_800,
    ...sharedPricing,
  },
  {
    slug: "caramel-latte",
    name: "Caramel Latte",
    description: "Cold brew con leche de avena y caramelo.",
    caffeineMg: 142,
    imageUrl: "/productos/caramel-latte.webp",
    stockUnits: 2_100,
    ...sharedPricing,
  },
  {
    slug: "mocha",
    name: "Mocha",
    description: "Cold brew con leche y cacao.",
    caffeineMg: 142,
    imageUrl: "/productos/mocha.webp",
    stockUnits: 1_200,
    ...sharedPricing,
  },
];
