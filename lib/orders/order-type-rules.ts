import type { CustomerSegment, OrderType } from "@/lib/db/schema";
import { WHOLESALE_MIN_UNITS } from "./order-limits";
import { defaultOrderTypeFor } from "./order-type-defaults";

export function resolveOrderTypeForPurchase(
  knownSegment: CustomerSegment | null,
  totalUnits: number,
): OrderType {
  if (knownSegment) return defaultOrderTypeFor(knownSegment);
  return totalUnits >= WHOLESALE_MIN_UNITS ? "wholesale" : "retail";
}

export function countTotalUnits(lines: readonly { quantity: number }[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}
