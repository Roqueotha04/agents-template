"use client";

import { MessageScrollArea } from "@/components/chats/MessageScrollArea";
import { EnterPresence } from "@/components/motion/EnterPresence";
import { MotionListItem } from "@/components/motion/MotionListItem";
import { Notice } from "@/components/ui/Notice";
import { TypingIndicator } from "@/components/ui/TypingIndicator";
import { AssistantMessage } from "./AssistantMessage";
import { AssistantSuggestions } from "./AssistantSuggestions";
import { ASSISTANT_TYPING_ROW_CLASSES, assistantMessageRowClasses } from "./assistant-message-styles";
import type { AssistantConversation } from "./useAssistantConversation";

export function AssistantThread({ conversation }: { conversation: AssistantConversation }) {
  const { messages, problem, isThinking, send } = conversation;
  const scrollKey = `${messages.at(-1)?.id ?? "empty"}-${isThinking}-${problem ?? ""}`;

  return (
    <MessageScrollArea latestMessageId={scrollKey} className="flex-1 bg-canvas/60 px-4 py-4">
      {messages.length === 0 ? (
        <AssistantSuggestions onPick={send} />
      ) : (
        <ul className="flex flex-col gap-2.5" aria-live="polite">
          <EnterPresence>
            {messages.map((message) => (
              <MotionListItem key={message.id} className={assistantMessageRowClasses(message.author)}>
                <AssistantMessage text={message.text} />
              </MotionListItem>
            ))}
            {isThinking && (
              <MotionListItem key="typing" className={ASSISTANT_TYPING_ROW_CLASSES}>
                <TypingIndicator label="Claude está pensando" />
              </MotionListItem>
            )}
          </EnterPresence>
        </ul>
      )}
      {problem && (
        <Notice tone="danger" className="mt-3">
          {problem}
        </Notice>
      )}
    </MessageScrollArea>
  );
}
