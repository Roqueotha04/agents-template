export const CONVERSATION_FILTERS = ["all", "needs_human", "bot", "human", "closed"] as const;

export type ConversationFilter = (typeof CONVERSATION_FILTERS)[number];

export const CONVERSATION_FILTER_LABELS: Record<ConversationFilter, string> = {
  all: "Todas",
  needs_human: "Necesitan humano",
  bot: "Bot",
  human: "Tomadas",
  closed: "Cerradas",
};

export function parseConversationFilter(value: unknown): ConversationFilter {
  return CONVERSATION_FILTERS.find((filter) => filter === value) ?? "all";
}
