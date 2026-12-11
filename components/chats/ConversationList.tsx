import type { ConversationFilter } from "@/lib/conversations/conversation-filters";
import type { ConversationSummary } from "@/lib/conversations/conversation-queries";
import { ConversationRow } from "./ConversationRow";

interface ConversationListProps {
  conversations: readonly ConversationSummary[];
  filter: ConversationFilter;
  selectedConversationId?: string;
}

export function ConversationList({ conversations, filter, selectedConversationId }: ConversationListProps) {
  return (
    <ul className="surface-card divide-y divide-line overflow-hidden">
      {conversations.map((conversation) => (
        <li key={conversation.id}>
          <ConversationRow
            conversation={conversation}
            filter={filter}
            isSelected={conversation.id === selectedConversationId}
          />
        </li>
      ))}
    </ul>
  );
}
