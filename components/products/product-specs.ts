import type { Product } from "@/lib/db/schema";

export function describeProductSpecs(product: Pick<Product, "volumeMl" | "caffeineMg">): string {
  return [product.volumeMl && `${product.volumeMl} ml`, product.caffeineMg && `${product.caffeineMg} mg cafeína`]
    .filter(Boolean)
    .join(" · ");
}
