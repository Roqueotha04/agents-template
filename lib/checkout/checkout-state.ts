import type { CheckoutLink, OrderStatus } from "@/lib/db/schema";

export type CheckoutState = "ready" | "confirmed" | "expired" | "cancelled" | "unavailable";

export function resolveCheckoutState(
  link: Pick<CheckoutLink, "expiresAt" | "usedAt">,
  orderStatus: OrderStatus,
  now: Date = new Date(),
): CheckoutState {
  if (orderStatus === "cancelled") return "cancelled";
  if (link.usedAt || orderStatus !== "pending") return "confirmed";
  if (link.expiresAt <= now) return "expired";
  return "ready";
}
