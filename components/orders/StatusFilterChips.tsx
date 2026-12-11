import Link from "next/link";
import { filterChipClasses } from "@/components/ui/filter-chip-styles";
import { orderStatusEnum } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { buildOrderFilterHref, type OrderFilters } from "@/lib/orders/order-filters";


export function StatusFilterChips({ filters }: { filters: OrderFilters }) {
  const chips = [
    { label: "Todos", href: buildOrderFilterHref({ ...filters, status: undefined }), isActive: !filters.status },
    ...orderStatusEnum.enumValues.map((status) => ({
      label: ORDER_STATUS_LABELS[status],
      href: buildOrderFilterHref({ ...filters, status }),
      isActive: filters.status === status,
    })),
  ];

  return (
    <nav aria-label="Filtrar por estado" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={chip.href}
          aria-current={chip.isActive ? "page" : undefined}
          className={filterChipClasses(chip.isActive)}
        >
          {chip.label}
        </Link>
      ))}
    </nav>
  );
}
