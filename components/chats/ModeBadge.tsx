import { CONVERSATION_MODE_LABELS } from "@/lib/conversations/conversation-labels";
import type { ConversationMode } from "@/lib/db/schema";
import { MODE_BADGE_CLASSES, MODE_DOT_CLASSES } from "./mode-styles";

export function ModeBadge({ mode }: { mode: ConversationMode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap ${MODE_BADGE_CLASSES[mode]}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${MODE_DOT_CLASSES[mode]}`} />
      {CONVERSATION_MODE_LABELS[mode]}
    </span>
  );
}
