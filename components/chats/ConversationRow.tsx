import Link from "next/link";
import type { ConversationFilter } from "@/lib/conversations/conversation-filters";
import type { ConversationSummary } from "@/lib/conversations/conversation-queries";
import { buildConversationHref } from "./chat-hrefs";
import { ConversationAvatar } from "./ConversationAvatar";
import { conversationDisplayName } from "./conversation-display";
import { formatConversationTime } from "./message-time";
import { ModeBadge } from "./ModeBadge";
import { NeedsHumanLabel } from "./NeedsHumanLabel";
import { UnreadCountPill } from "./UnreadCountPill";

interface ConversationRowProps {
  conversation: ConversationSummary;
  filter: ConversationFilter;
  isSelected: boolean;
}

export function ConversationRow({ conversation, filter, isSelected }: ConversationRowProps) {
  const displayName = conversationDisplayName(conversation);
  const hasUnread = conversation.unreadCount > 0;

  return (
    <Link
      href={buildConversationHref(conversation.id, filter)}
      aria-current={isSelected ? "page" : undefined}
      className="flex gap-3 px-4 py-3.5 transition-colors hover:bg-muted/60 aria-[current=page]:bg-muted aria-[current=page]:shadow-[inset_2px_0_0_var(--coral)]"
    >
      <ConversationAvatar displayName={displayName} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className={`truncate text-sm text-ink ${hasUnread ? "font-semibold" : "font-medium"}`}>{displayName}</p>
          <time
            dateTime={conversation.lastMessageAt.toISOString()}
            className="shrink-0 font-mono text-[0.6875rem] text-ink-faint"
          >
            {formatConversationTime(conversation.lastMessageAt)}
          </time>
        </div>
        <p className={`truncate text-[0.8125rem] ${hasUnread ? "text-ink" : "text-ink-faint"}`}>
          {conversation.lastMessage ?? "Sin mensajes todavía"}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <ModeBadge mode={conversation.mode} />
          {conversation.needsHuman && <NeedsHumanLabel />}
          <span className="ml-auto">
            <UnreadCountPill count={conversation.unreadCount} />
          </span>
        </div>
      </div>
    </Link>
  );
}
