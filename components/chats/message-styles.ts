import type { MessageAuthor } from "@/lib/db/schema";

type BubbleAuthor = Exclude<MessageAuthor, "system">;

const BUBBLE_ROW_BASE = "flex max-w-[85%] flex-col sm:max-w-[75%]";

export const MESSAGE_ROW_CLASSES: Record<MessageAuthor, string> = {
  customer: `${BUBBLE_ROW_BASE} self-start`,
  agent: `${BUBBLE_ROW_BASE} self-end`,
  admin: `${BUBBLE_ROW_BASE} self-end`,
  system: "mx-auto max-w-md px-2 text-center text-xs text-ink-faint",
};

export const BUBBLE_TONE_CLASSES: Record<BubbleAuthor, string> = {
  customer: "rounded-bl-md border border-line bg-paper shadow-control",
  agent: "rounded-br-md border border-sky/10 bg-sky/8",
  admin: "rounded-br-md border border-sun/30 bg-sun/18",
};
