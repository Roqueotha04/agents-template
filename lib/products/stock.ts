import { and, eq, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { products } from "@/lib/db/schema";
import { MAX_UNITS_PER_ORDER_LINE } from "@/lib/orders/order-limits";

export interface StockRequestLine {
  productId: string;
  quantity: number;
}

export interface StockCheckLine {
  productId: string;
  productName: string;
  requested: number;
  available: number;
  isAvailable: boolean;
  exceedsLineLimit: boolean;
}

export async function checkStockAvailability(lines: readonly StockRequestLine[]): Promise<StockCheckLine[]> {
  if (lines.length === 0) return [];
  const catalog = await getDb()
    .select({ id: products.id, name: products.name, stockUnits: products.stockUnits })
    .from(products)
    .where(and(inArray(products.id, lines.map((line) => line.productId)), eq(products.isActive, true)));

  return lines.map((line) => {
    const product = catalog.find((candidate) => candidate.id === line.productId);
    const available = product?.stockUnits ?? 0;
    return {
      productId: line.productId,
      productName: product?.name ?? "Producto no disponible",
      requested: line.quantity,
      available,
      isAvailable: Boolean(product) && line.quantity <= available,
      exceedsLineLimit: line.quantity > MAX_UNITS_PER_ORDER_LINE,
    };
  });
}

export function describeStockShortages(checks: readonly StockCheckLine[]): string | null {
  const shortages = checks.filter((check) => !check.isAvailable);
  if (shortages.length === 0) return null;
  return shortages
    .map((check) => `${check.productName} (pedís ${check.requested}, hay ${check.available})`)
    .join(", ");
}
