import { LinkifiedText } from "@/components/chats/linkify";
import { formatMessageTime } from "@/components/chats/message-time";
import type { ConversationMessage } from "@/lib/db/schema";

export function SimulatorMessage({ message }: { message: ConversationMessage }) {
  return (
    <>
      <p className="break-words whitespace-pre-line">
        <LinkifiedText text={message.body} />
      </p>
      <time dateTime={message.createdAt.toISOString()} className="mt-0.5 self-end text-[0.6875rem] text-ink-faint tabular-nums">
        {formatMessageTime(message.createdAt)}
      </time>
    </>
  );
}
