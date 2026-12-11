import Link from "next/link";
import { StatusBadge } from "@/components/orders/StatusBadge";
import type { OrderStatus } from "@/lib/db/schema";
import { formatCurrency, formatOrderCode, formatShortDate } from "@/lib/format";

export interface RecentOrder {
  id: string;
  number: number;
  status: OrderStatus;
  totalCents: number;
  createdAt: Date;
}

export function RecentOrdersList({ orders }: { orders: readonly RecentOrder[] }) {
  if (orders.length === 0) {
    return <p className="text-sm text-ink-soft">Sin pedidos todavía.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-line">
      {orders.map((order) => (
        <li key={order.id}>
          <Link
            href={`/pedidos/${order.id}`}
            className="-mx-2 flex items-center justify-between gap-3 rounded-control px-2 py-2.5 transition-colors hover:bg-muted/60"
          >
            <div className="min-w-0">
              <p className="font-mono text-[0.8125rem] text-ink">{formatOrderCode(order.number)}</p>
              <p className="text-xs text-ink-faint tabular-nums">
                {formatShortDate(order.createdAt)} · {formatCurrency(order.totalCents)}
              </p>
            </div>
            <StatusBadge status={order.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
