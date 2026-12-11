import "server-only";
import { and, asc, count, desc, eq, lt } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products, stockAdjustments } from "@/lib/db/schema";
import { LOW_STOCK_THRESHOLD_UNITS } from "./stock-level";

export async function listProducts() {
  return getDb().select().from(products).orderBy(asc(products.name));
}

export async function listActiveProducts() {
  return getDb()
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(asc(products.name));
}

export async function findProductById(productId: string) {
  const [product] = await getDb().select().from(products).where(eq(products.id, productId));
  return product ?? null;
}

export async function countActiveProductsNeedingRestock() {
  const [result] = await getDb()
    .select({ total: count() })
    .from(products)
    .where(and(eq(products.isActive, true), lt(products.stockUnits, LOW_STOCK_THRESHOLD_UNITS)));
  return result?.total ?? 0;
}

export async function listRecentStockAdjustments(productId: string, limit: number) {
  return getDb()
    .select()
    .from(stockAdjustments)
    .where(eq(stockAdjustments.productId, productId))
    .orderBy(desc(stockAdjustments.createdAt))
    .limit(limit);
}
