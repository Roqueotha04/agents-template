import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Notice } from "@/components/ui/Notice";
import { CONVERSATION_CHANNEL_LABELS } from "@/lib/conversations/conversation-labels";
import type { Conversation } from "@/lib/db/schema";
import { ConversationActions } from "./ConversationActions";
import { ConversationAvatar } from "./ConversationAvatar";
import { ModeBadge } from "./ModeBadge";
import { NeedsHumanLabel } from "./NeedsHumanLabel";

interface ConversationHeaderProps {
  conversation: Conversation;
  displayName: string;
  backHref: string;
}

export function ConversationHeader({ conversation, displayName, backHref }: ConversationHeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:px-5">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-ink-soft hover:text-ink lg:hidden"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Inbox
      </Link>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <ConversationAvatar displayName={displayName} />
          <div className="min-w-0">
            <h2 className="truncate font-semibold text-ink">{displayName}</h2>
            <p className="truncate text-[0.8125rem] text-ink-faint tabular-nums">
              {conversation.contactPhone} · {CONVERSATION_CHANNEL_LABELS[conversation.channel]}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <ModeBadge mode={conversation.mode} />
              {conversation.needsHuman && <NeedsHumanLabel />}
            </div>
          </div>
        </div>
        <ConversationActions conversationId={conversation.id} mode={conversation.mode} />
      </div>
      {conversation.handoffReason && (
        <Notice tone="danger">
          <span className="font-semibold">Motivo de la derivación:</span> {conversation.handoffReason}
        </Notice>
      )}
    </header>
  );
}
