import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import type { ConversationFilter } from "@/lib/conversations/conversation-filters";
import type { ConversationSummary } from "@/lib/conversations/conversation-queries";
import { ConversationFilterChips } from "./ConversationFilterChips";
import { ConversationList } from "./ConversationList";

interface ConversationListPanelProps {
  conversations: readonly ConversationSummary[];
  filter: ConversationFilter;
  selectedConversationId?: string;
}

export function ConversationListPanel({ conversations, filter, selectedConversationId }: ConversationListPanelProps) {
  const isFiltered = filter !== "all";

  return (
    <div className="flex flex-col gap-4">
      <ConversationFilterChips activeFilter={filter} />
      {conversations.length > 0 ? (
        <ConversationList
          conversations={conversations}
          filter={filter}
          selectedConversationId={selectedConversationId}
        />
      ) : (
        <EmptyState
          title={isFiltered ? "Nada por acá" : "Todavía no hay chats"}
          description={
            isFiltered
              ? "No hay conversaciones con ese filtro."
              : "Cuando un cliente escriba por WhatsApp, la conversación aparece acá."
          }
          action={
            isFiltered ? (
              <LinkButton href="/chats" variant="secondary">
                Ver todas
              </LinkButton>
            ) : (
              <LinkButton href="/simulador" variant="secondary">
                Probar en el simulador
              </LinkButton>
            )
          }
        />
      )}
    </div>
  );
}
