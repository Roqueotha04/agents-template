import type { OrderType, Product } from "@/lib/db/schema";

type PricedProduct = Pick<Product, "retailPriceCents" | "wholesalePriceCents">;

export function resolveUnitPriceCents(product: PricedProduct, orderType: OrderType): number {
  if (orderType === "retail") return product.retailPriceCents;
  return product.wholesalePriceCents ?? product.retailPriceCents;
}

export function calculateTotalCents(
  lines: readonly { quantity: number; unitPriceCents: number }[],
): number {
  return lines.reduce((total, line) => total + line.quantity * line.unitPriceCents, 0);
}
