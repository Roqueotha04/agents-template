import { eq, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products, stockAdjustments } from "@/lib/db/schema";
import type { Actor } from "@/lib/orders/actor";
import { slugify } from "@/lib/slug";
import type { NewProductInput, ProductDetailsInput, StockAdjustment } from "./product-schema";

function withResolvedSlug<Input extends ProductDetailsInput>(input: Input) {
  return { ...input, slug: input.slug ?? slugify(input.name) };
}

export async function createProduct(input: NewProductInput) {
  const [product] = await getDb()
    .insert(products)
    .values(withResolvedSlug(input))
    .returning({ id: products.id });
  return product;
}

export async function updateProduct(productId: string, input: ProductDetailsInput) {
  await getDb().update(products).set(withResolvedSlug(input)).where(eq(products.id, productId));
}

function toStockDelta({ units, direction }: StockAdjustment): number {
  return direction === "withdraw" ? -units : units;
}

export async function adjustProductStock(
  productId: string,
  adjustment: StockAdjustment,
  actor: Actor,
  reason: string | null = null,
) {
  const deltaUnits = toStockDelta(adjustment);
  const result = await getDb().execute<{ stock_units: number }>(sql`
    with updated_product as (
      update ${products}
      set stock_units = stock_units + ${deltaUnits}, updated_at = now()
      where ${products.id} = ${productId}
      returning id, stock_units
    ), recorded_adjustment as (
      insert into ${stockAdjustments} (product_id, delta_units, resulting_stock_units, reason, actor_type, actor_name)
      select id, ${deltaUnits}, stock_units, ${reason}, ${actor.type}::actor_type, ${actor.name}
      from updated_product
    )
    select stock_units from updated_product
  `);
  const [product] = result.rows;
  return product ? { stockUnits: product.stock_units } : null;
}
