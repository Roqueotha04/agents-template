import { MESSAGE_AUTHOR_LABELS } from "@/lib/conversations/conversation-labels";
import type { ConversationMessage } from "@/lib/db/schema";
import { LinkifiedText } from "./linkify";
import { BUBBLE_TONE_CLASSES } from "./message-styles";
import { formatMessageTime } from "./message-time";

interface MessageBubbleProps {
  message: ConversationMessage;
  author: "customer" | "agent" | "admin";
}

export function MessageBubble({ message, author }: MessageBubbleProps) {
  const isTeamMessage = author !== "customer";

  return (
    <>
      <div className={`rounded-2xl px-3.5 py-2.5 text-sm text-ink ${BUBBLE_TONE_CLASSES[author]}`}>
        {isTeamMessage && (
          <p className="mb-0.5 text-[0.6875rem] font-medium text-ink-faint">{MESSAGE_AUTHOR_LABELS[author]}</p>
        )}
        <p className="break-words whitespace-pre-line">
          <LinkifiedText text={message.body} />
        </p>
      </div>
      <time
        dateTime={message.createdAt.toISOString()}
        className={`mt-1 px-1 font-mono text-[0.6875rem] text-ink-faint ${isTeamMessage ? "text-right" : ""}`}
      >
        {formatMessageTime(message.createdAt)}
      </time>
    </>
  );
}
