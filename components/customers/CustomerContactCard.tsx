import Link from "next/link";
import type { Customer } from "@/lib/db/schema";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";
import { buildInstagramLink, buildWhatsAppLink } from "@/lib/customers/contact-links";

export function CustomerContactCard({ customer }: { customer: Customer }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <Link href={`/clientes/${customer.id}`} className="text-base font-semibold text-ink hover:text-sky">
          {customer.name}
        </Link>
        <p className="text-sm text-ink-faint">
          {CUSTOMER_SEGMENT_LABELS[customer.segment]}
          {customer.city && ` · ${customer.city}`}
        </p>
      </div>
      <ul className="flex flex-col gap-1.5 text-sm">
        {customer.phone && (
          <li>
            <a href={buildWhatsAppLink(customer.phone)} target="_blank" rel="noopener noreferrer" className="font-medium text-sky hover:underline">
              WhatsApp {customer.phone}
            </a>
          </li>
        )}
        {customer.instagramHandle && (
          <li>
            <a href={buildInstagramLink(customer.instagramHandle)} target="_blank" rel="noopener noreferrer" className="font-medium text-sky hover:underline">
              @{customer.instagramHandle}
            </a>
          </li>
        )}
        {customer.dni && <li className="text-ink-soft tabular-nums">DNI {customer.dni}</li>}
        {customer.email && <li className="text-ink-soft">{customer.email}</li>}
      </ul>
    </div>
  );
}
