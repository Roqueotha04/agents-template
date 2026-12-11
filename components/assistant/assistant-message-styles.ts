import type { AssistantMessageAuthor } from "./useAssistantConversation";

const ROW_BASE = "flex max-w-[85%] flex-col rounded-xl px-3.5 py-2.5 text-sm";

const AUTHOR_ROW_CLASSES: Record<AssistantMessageAuthor, string> = {
  admin: `${ROW_BASE} self-end rounded-br-sm bg-ink text-paper`,
  assistant: `${ROW_BASE} self-start rounded-bl-sm border border-line bg-paper text-ink shadow-control`,
};

export function assistantMessageRowClasses(author: AssistantMessageAuthor): string {
  return AUTHOR_ROW_CLASSES[author];
}

export const ASSISTANT_TYPING_ROW_CLASSES =
  "flex self-start rounded-xl rounded-bl-sm border border-line bg-paper px-3.5 py-3 shadow-control";
