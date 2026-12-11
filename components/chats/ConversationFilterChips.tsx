import Link from "next/link";
import { filterChipClasses } from "@/components/ui/filter-chip-styles";
import {
  CONVERSATION_FILTER_LABELS,
  CONVERSATION_FILTERS,
  type ConversationFilter,
} from "@/lib/conversations/conversation-filters";
import { buildConversationListHref } from "./chat-hrefs";


export function ConversationFilterChips({ activeFilter }: { activeFilter: ConversationFilter }) {
  return (
    <nav aria-label="Filtrar conversaciones" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {CONVERSATION_FILTERS.map((filter) => {
        const isActive = filter === activeFilter;
        return (
          <Link
            key={filter}
            href={buildConversationListHref(filter)}
            aria-current={isActive ? "page" : undefined}
            className={filterChipClasses(isActive)}
          >
            {CONVERSATION_FILTER_LABELS[filter]}
          </Link>
        );
      })}
    </nav>
  );
}
