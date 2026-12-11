import Link from "next/link";
import { formatCurrency, formatOrderCode, formatShortDate } from "@/lib/format";
import { ORDER_CHANNEL_LABELS, ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import type { OrderSummary } from "@/lib/orders/order-queries";
import { StatusBadge } from "./StatusBadge";

export function OrderList({ orders }: { orders: readonly OrderSummary[] }) {
  return (
    <ul className="divide-y divide-line">
      {orders.map((order) => {
        const orderCode = formatOrderCode(order.number);
        return (
          <li key={order.id}>
            <Link
              href={`/pedidos/${order.id}`}
              className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:px-5"
            >
              <span className="hidden w-22 shrink-0 font-mono text-[0.8125rem] text-ink-soft sm:block">
                {orderCode}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{order.customerName}</p>
                <p className="truncate text-[0.8125rem] text-ink-faint">
                  <span className="font-mono sm:hidden">{orderCode} · </span>
                  {ORDER_TYPE_LABELS[order.type]} · {ORDER_CHANNEL_LABELS[order.channel]} ·{" "}
                  {formatShortDate(order.createdAt)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-6">
                <span className="font-medium text-ink tabular-nums sm:w-28 sm:text-right">
                  {formatCurrency(order.totalCents)}
                </span>
                <StatusBadge status={order.status} />
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
