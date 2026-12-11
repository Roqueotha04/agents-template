import type { Conversation, ConversationMessage } from "@/lib/db/schema";

const AGENT_START_GRACE_MS = 20_000;

export function isAgentReplying(
  conversation: Pick<Conversation, "mode" | "agentBusyUntil">,
  lastVisibleMessage: Pick<ConversationMessage, "author" | "createdAt"> | undefined,
  now: Date = new Date(),
): boolean {
  if (conversation.mode !== "bot" || lastVisibleMessage?.author !== "customer") return false;
  const isLocked = Boolean(conversation.agentBusyUntil && conversation.agentBusyUntil > now);
  const isJustReceived = now.getTime() - lastVisibleMessage.createdAt.getTime() < AGENT_START_GRACE_MS;
  return isLocked || isJustReceived;
}
