import type { OrderStatus } from "@/lib/db/schema";

export const ORDER_STATUS_FLOW: readonly OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "in_transit",
  "delivered",
];

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["preparing", "cancelled"],
  preparing: ["in_transit", "cancelled"],
  in_transit: ["delivered"],
  delivered: [],
  cancelled: [],
};

const ITEM_EDITABLE_STATUSES: readonly OrderStatus[] = ["pending", "confirmed"];

export function getNextStatuses(status: OrderStatus): readonly OrderStatus[] {
  return ALLOWED_TRANSITIONS[status];
}

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function canEditItems(status: OrderStatus): boolean {
  return ITEM_EDITABLE_STATUSES.includes(status);
}
