import type { OrderStatus } from "@/lib/db/schema";

export const STATUS_DOT_CLASSES: Record<OrderStatus, string> = {
  pending: "bg-sun",
  confirmed: "bg-sky",
  preparing: "bg-sky",
  in_transit: "bg-brand",
  delivered: "bg-leaf",
  cancelled: "bg-ink/30",
};

export const STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  pending: "bg-sun/25 text-ink",
  confirmed: "bg-sky/12 text-sky",
  preparing: "bg-sky/12 text-sky",
  in_transit: "bg-brand/12 text-brand-deep",
  delivered: "bg-leaf/12 text-leaf",
  cancelled: "bg-ink/8 text-ink-soft line-through decoration-ink/30",
};
