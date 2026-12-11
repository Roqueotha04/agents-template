import Link from "next/link";
import type { Customer } from "@/lib/db/schema";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";

export function CustomerSummary({ customer }: { customer: Customer | null }) {
  if (!customer) {
    return <p className="text-sm text-ink-soft">Sin cliente vinculado todavía.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <Link href={`/clientes/${customer.id}`} className="font-semibold text-ink hover:text-sky">
        {customer.name}
      </Link>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-ink-faint">Tipo</dt>
        <dd className="text-ink">{CUSTOMER_SEGMENT_LABELS[customer.segment]}</dd>
        <dt className="text-ink-faint">DNI</dt>
        <dd className="text-ink tabular-nums">{customer.dni ?? "—"}</dd>
        <dt className="text-ink-faint">Teléfono</dt>
        <dd className="text-ink tabular-nums">{customer.phone ?? "—"}</dd>
      </dl>
    </div>
  );
}
