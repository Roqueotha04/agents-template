import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products } from "@/lib/db/schema";
import { slugify } from "@/lib/slug";
import type { ProductInput } from "./product-schema";

export async function createProduct(input: ProductInput) {
  const [product] = await getDb()
    .insert(products)
    .values({ ...input, slug: slugify(input.name) })
    .returning({ id: products.id });
  return product;
}

export async function updateProduct(productId: string, input: ProductInput) {
  await getDb().update(products).set(input).where(eq(products.id, productId));
}
