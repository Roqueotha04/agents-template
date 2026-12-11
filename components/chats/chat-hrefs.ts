import type { ConversationFilter } from "@/lib/conversations/conversation-filters";

function filterQuery(filter: ConversationFilter): string {
  return filter === "all" ? "" : `?filtro=${filter}`;
}

export function buildConversationListHref(filter: ConversationFilter): string {
  return `/chats${filterQuery(filter)}`;
}

export function buildConversationHref(conversationId: string, filter: ConversationFilter): string {
  return `/chats/${conversationId}${filterQuery(filter)}`;
}
