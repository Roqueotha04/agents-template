import "server-only";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products } from "@/lib/db/schema";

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
