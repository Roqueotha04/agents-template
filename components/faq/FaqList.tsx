import Link from "next/link";
import { faqCategoryEnum, type FaqEntry } from "@/lib/db/schema";
import { FAQ_CATEGORY_LABELS } from "@/lib/faq/faq-labels";
import { FaqStatusBadge } from "./FaqStatusBadge";

function groupByCategory(entries: readonly FaqEntry[]) {
  return faqCategoryEnum.enumValues
    .map((category) => ({
      category,
      entries: entries.filter((entry) => entry.category === category),
    }))
    .filter((group) => group.entries.length > 0);
}

export function FaqList({ entries }: { entries: readonly FaqEntry[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groupByCategory(entries).map((group) => (
        <section key={group.category} aria-labelledby={`faq-${group.category}`}>
          <h2
            id={`faq-${group.category}`}
            className="mb-2 flex items-baseline gap-2 px-1 text-sm font-semibold text-ink"
          >
            {FAQ_CATEGORY_LABELS[group.category]}
            <span className="font-normal text-ink-faint tabular-nums">{group.entries.length}</span>
          </h2>
          <ul className="surface-card divide-y divide-line overflow-hidden">
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/agente/faq/${entry.id}`}
                  className="flex items-start gap-4 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className={`font-medium ${entry.isActive ? "text-ink" : "text-ink-faint"}`}>{entry.question}</p>
                    <p className="mt-0.5 line-clamp-2 text-[0.8125rem] text-ink-faint">{entry.answer}</p>
                  </div>
                  <FaqStatusBadge isActive={entry.isActive} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
