import { EnterPresence } from "@/components/motion/EnterPresence";
import { MotionListItem } from "@/components/motion/MotionListItem";
import type { ConversationMessage } from "@/lib/db/schema";
import { MessageBubble } from "./MessageBubble";
import { MessageScrollArea } from "./MessageScrollArea";
import { MESSAGE_ROW_CLASSES } from "./message-styles";
import { SystemEventLine } from "./SystemEventLine";

export function MessageThread({ messages }: { messages: readonly ConversationMessage[] }) {
  return (
    <MessageScrollArea
      latestMessageId={messages.at(-1)?.id}
      className="h-[58dvh] bg-canvas px-3 py-4 sm:px-5 lg:h-[calc(100dvh-22rem)] lg:min-h-[22rem]"
    >
      {messages.length > 0 ? (
        <ol className="flex flex-col gap-3">
          <EnterPresence>
            {messages.map((message) => (
              <MotionListItem key={message.id} className={MESSAGE_ROW_CLASSES[message.author]}>
                {message.author === "system" ? (
                  <SystemEventLine message={message} />
                ) : (
                  <MessageBubble message={message} author={message.author} />
                )}
              </MotionListItem>
            ))}
          </EnterPresence>
        </ol>
      ) : (
        <p className="py-10 text-center text-sm text-ink-faint">Todavía no hay mensajes.</p>
      )}
    </MessageScrollArea>
  );
}
