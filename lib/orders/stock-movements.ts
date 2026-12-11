import type { OrderStatus } from "@/lib/db/schema";

export type StockMovement = "reserve" | "release" | "none";

const STATUSES_HOLDING_STOCK: readonly OrderStatus[] = ["confirmed", "preparing"];

export function stockMovementFor(fromStatus: OrderStatus, toStatus: OrderStatus): StockMovement {
  if (fromStatus === "pending" && toStatus === "confirmed") return "reserve";
  if (toStatus === "cancelled" && STATUSES_HOLDING_STOCK.includes(fromStatus)) return "release";
  return "none";
}

export function holdsStock(status: OrderStatus): boolean {
  return STATUSES_HOLDING_STOCK.includes(status);
}
