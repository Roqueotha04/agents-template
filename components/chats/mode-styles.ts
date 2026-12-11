import type { ConversationMode } from "@/lib/db/schema";

export const MODE_BADGE_CLASSES: Record<ConversationMode, string> = {
  bot: "bg-sky/12 text-sky",
  human: "bg-sun/30 text-ink",
  closed: "bg-ink/8 text-ink-soft",
};

export const MODE_DOT_CLASSES: Record<ConversationMode, string> = {
  bot: "bg-sky",
  human: "bg-sun",
  closed: "bg-ink/30",
};
