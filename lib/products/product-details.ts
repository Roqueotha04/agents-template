import type { Product } from "@/lib/db/schema";
import type { ProductDetailsInput } from "./product-schema";

export function toProductDetails(product: Product): ProductDetailsInput {
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    caffeineMg: product.caffeineMg,
    volumeMl: product.volumeMl,
    retailPriceCents: product.retailPriceCents,
    wholesalePriceCents: product.wholesalePriceCents,
    imageUrl: product.imageUrl,
    isActive: product.isActive,
  };
}
