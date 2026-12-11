import Link from "next/link";
import { filterChipClasses } from "@/components/ui/filter-chip-styles";
import { faqCategoryEnum } from "@/lib/db/schema";
import { buildFaqFilterHref, type FaqFilters } from "@/lib/faq/faq-filters";
import { FAQ_CATEGORY_LABELS } from "@/lib/faq/faq-labels";


export function FaqCategoryFilter({ filters }: { filters: FaqFilters }) {
  const chips = [
    { label: "Todas", href: buildFaqFilterHref({ ...filters, category: undefined }), isActive: !filters.category },
    ...faqCategoryEnum.enumValues.map((category) => ({
      label: FAQ_CATEGORY_LABELS[category],
      href: buildFaqFilterHref({ ...filters, category }),
      isActive: filters.category === category,
    })),
  ];

  return (
    <nav aria-label="Filtrar por categoría" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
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
