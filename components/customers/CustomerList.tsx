import Link from "next/link";
import type { Customer } from "@/lib/db/schema";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";

export function CustomerList({ customers }: { customers: readonly Customer[] }) {
  return (
    <ul className="divide-y divide-line">
      {customers.map((customer) => (
        <li key={customer.id}>
          <Link
            href={`/clientes/${customer.id}`}
            className="flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:px-5"
          >
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold text-ink-soft"
            >
              {customer.name.trim().charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">{customer.name}</p>
              <p className="truncate text-[0.8125rem] text-ink-faint">
                {[customer.phone, customer.instagramHandle && `@${customer.instagramHandle}`, customer.city]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-soft">
              {CUSTOMER_SEGMENT_LABELS[customer.segment]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
