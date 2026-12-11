import type { ConversationMode } from "@/lib/db/schema";

const LOCKED_COMPOSER_HINTS: Record<Exclude<ConversationMode, "human">, string> = {
  bot: "El bot está respondiendo. Tomá la conversación para escribir.",
  closed: "La conversación está cerrada. Si el cliente vuelve a escribir, la retoma el bot.",
};

export function ComposerLockedHint({ mode }: { mode: Exclude<ConversationMode, "human"> }) {
  return <p className="text-center text-sm text-ink-faint">{LOCKED_COMPOSER_HINTS[mode]}</p>;
}
