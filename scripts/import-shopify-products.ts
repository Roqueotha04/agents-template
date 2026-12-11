import "./load-env";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products } from "@/lib/db/schema";

const STORE_CATALOG_URL = "https://deseado.com.ar/products.json?limit=250";
const DESCRIPTION_MAX_LENGTH = 400;
const isDryRun = process.argv.includes("--dry-run");

interface ShopifyVariant {
  title: string;
  price: string;
  available?: boolean;
}

interface ShopifyProduct {
  title: string;
  handle: string;
  body_html: string | null;
  variants: ShopifyVariant[];
  images: { src: string }[];
}

function stripHtml(html: string | null): string | null {
  if (!html) return null;
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.slice(0, DESCRIPTION_MAX_LENGTH) : null;
}

function readCansInVariant(variantTitle: string): number {
  const cans = Number(variantTitle.match(/\d+/)?.[0]);
  return Number.isFinite(cans) && cans > 0 ? cans : 1;
}

function cheapestEntryPricePerCanCents(variants: readonly ShopifyVariant[]): number {
  const smallestPack = [...variants].sort(
    (first, second) => readCansInVariant(first.title) - readCansInVariant(second.title),
  )[0];
  return Math.round((Number(smallestPack.price) * 100) / readCansInVariant(smallestPack.title));
}

function readCaffeineMg(text: string | null): number | null {
  const milligrams = text?.match(/(\d{2,3})\s*mg/i)?.[1];
  return milligrams ? Number(milligrams) : null;
}

function readVolumeMl(text: string | null): number | null {
  const milliliters = text?.match(/(\d{3})\s*ml/i)?.[1];
  return milliliters ? Number(milliliters) : null;
}

function toProductRow(shopifyProduct: ShopifyProduct) {
  const description = stripHtml(shopifyProduct.body_html);
  return {
    slug: shopifyProduct.handle,
    name: shopifyProduct.title,
    description,
    caffeineMg: readCaffeineMg(description),
    volumeMl: readVolumeMl(description),
    retailPriceCents: cheapestEntryPricePerCanCents(shopifyProduct.variants),
    imageUrl: shopifyProduct.images[0]?.src ?? null,
  };
}

async function fetchStoreProducts(): Promise<ShopifyProduct[]> {
  const response = await fetch(STORE_CATALOG_URL, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`La tienda respondió ${response.status}. Si es 429, esperá unos minutos y reintentá.`);
  }
  const payload = (await response.json()) as { products: ShopifyProduct[] };
  return payload.products;
}

async function importProducts() {
  const rows = (await fetchStoreProducts()).map(toProductRow);
  console.table(rows.map(({ name, slug, retailPriceCents, caffeineMg }) => ({
    name,
    slug,
    precioPorLata: retailPriceCents / 100,
    caffeineMg,
  })));

  if (isDryRun) return;

  await getDb()
    .insert(products)
    .values(rows)
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        description: sql`excluded.description`,
        imageUrl: sql`excluded.image_url`,
        caffeineMg: sql`coalesce(excluded.caffeine_mg, ${products.caffeineMg})`,
        volumeMl: sql`coalesce(excluded.volume_ml, ${products.volumeMl})`,
      },
    });

  console.log(`Sincronizados ${rows.length} productos. Los precios existentes no se pisan; revisá packs y combos en el panel.`);
}

importProducts().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
