import type { OrderStatus } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { STATUS_BADGE_CLASSES, STATUS_DOT_CLASSES } from "./status-styles";

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_BADGE_CLASSES[status]}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${STATUS_DOT_CLASSES[status]}`} />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
