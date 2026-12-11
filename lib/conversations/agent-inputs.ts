import { and, asc, eq, gt, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { conversationMessages, conversations } from "@/lib/db/schema";

export async function findConversationForAgent(conversationId: string) {
  const [conversation] = await getDb()
    .select()
    .from(conversations)
    .where(eq(conversations.id, conversationId));
  return conversation ?? null;
}

export async function listMessagesPendingForAgent(conversationId: string, syncedAt: Date | null) {
  return getDb()
    .select({
      id: conversationMessages.id,
      author: conversationMessages.author,
      body: conversationMessages.body,
      createdAt: conversationMessages.createdAt,
    })
    .from(conversationMessages)
    .where(
      and(
        eq(conversationMessages.conversationId, conversationId),
        inArray(conversationMessages.author, ["customer", "admin"]),
        syncedAt ? gt(conversationMessages.createdAt, syncedAt) : undefined,
      ),
    )
    .orderBy(asc(conversationMessages.createdAt));
}

export async function isCustomerAwaitingAgentReply(conversationId: string): Promise<boolean> {
  const conversation = await findConversationForAgent(conversationId);
  if (!conversation) return false;
  const pendingMessages = await listMessagesPendingForAgent(conversationId, conversation.agentSyncedAt);
  return pendingMessages.at(-1)?.author === "customer";
}
