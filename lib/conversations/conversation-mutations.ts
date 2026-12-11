import { and, eq, isNull, lt, or, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  conversationMessages,
  conversations,
  type ConversationChannel,
  type MessageAuthor,
} from "@/lib/db/schema";
import { normalizePhone } from "@/lib/customers/contact-normalization";

const AGENT_LOCK_SECONDS = 180;

export interface IncomingCustomerMessage {
  channel: ConversationChannel;
  contactPhone: string;
  contactName: string | null;
  body: string;
}

export async function receiveCustomerMessage(message: IncomingCustomerMessage) {
  const db = getDb();
  const [conversation] = await db
    .insert(conversations)
    .values({
      channel: message.channel,
      contactPhone: normalizePhone(message.contactPhone),
      contactName: message.contactName,
      unreadCount: 1,
    })
    .onConflictDoUpdate({
      target: [conversations.channel, conversations.contactPhone],
      set: {
        contactName: sql`coalesce(excluded.contact_name, ${conversations.contactName})`,
        mode: sql`case when ${conversations.mode} = 'closed' then 'bot'::conversation_mode else ${conversations.mode} end`,
        unreadCount: sql`${conversations.unreadCount} + 1`,
        lastMessageAt: sql`now()`,
      },
    })
    .returning({ id: conversations.id, mode: conversations.mode });

  await db.insert(conversationMessages).values({
    conversationId: conversation.id,
    author: "customer",
    body: message.body,
  });

  return conversation;
}

async function appendMessage(
  conversationId: string,
  author: MessageAuthor,
  body: string,
  orderId: string | null = null,
) {
  const db = getDb();
  await db.batch([
    db.insert(conversationMessages).values({ conversationId, author, body, orderId }),
    db.update(conversations).set({ lastMessageAt: sql`now()` }).where(eq(conversations.id, conversationId)),
  ]);
}

export async function appendAgentMessage(conversationId: string, body: string, orderId: string | null = null) {
  await appendMessage(conversationId, "agent", body, orderId);
}

export async function appendAdminMessage(conversationId: string, body: string) {
  await appendMessage(conversationId, "admin", body);
}

export async function appendSystemMessage(conversationId: string, body: string, orderId: string | null = null) {
  await appendMessage(conversationId, "system", body, orderId);
}

export async function takeOverConversation(conversationId: string) {
  await getDb()
    .update(conversations)
    .set({ mode: "human", needsHuman: false })
    .where(eq(conversations.id, conversationId));
}

export async function returnConversationToBot(conversationId: string) {
  await getDb()
    .update(conversations)
    .set({ mode: "bot", needsHuman: false, handoffReason: null })
    .where(eq(conversations.id, conversationId));
}

export async function closeConversation(conversationId: string) {
  await getDb()
    .update(conversations)
    .set({ mode: "closed", needsHuman: false })
    .where(eq(conversations.id, conversationId));
}

export async function markConversationRead(conversationId: string) {
  await getDb().update(conversations).set({ unreadCount: 0 }).where(eq(conversations.id, conversationId));
}

export async function flagConversationNeedsHuman(conversationId: string, reason: string) {
  const db = getDb();
  await db.batch([
    db
      .update(conversations)
      .set({ needsHuman: true, handoffReason: reason })
      .where(eq(conversations.id, conversationId)),
    db.insert(conversationMessages).values({
      conversationId,
      author: "system",
      body: `Necesita a una persona: ${reason}`,
    }),
  ]);
}

export async function linkConversationCustomer(conversationId: string, customerId: string) {
  await getDb().update(conversations).set({ customerId }).where(eq(conversations.id, conversationId));
}

export async function acquireAgentLock(conversationId: string): Promise<boolean> {
  const locked = await getDb()
    .update(conversations)
    .set({ agentBusyUntil: sql`now() + make_interval(secs => ${AGENT_LOCK_SECONDS})` })
    .where(
      and(
        eq(conversations.id, conversationId),
        eq(conversations.mode, "bot"),
        or(isNull(conversations.agentBusyUntil), lt(conversations.agentBusyUntil, sql`now()`)),
      ),
    )
    .returning({ id: conversations.id });
  return locked.length > 0;
}

export async function releaseAgentLock(
  conversationId: string,
  transcriptAppend: readonly unknown[],
  syncedUntil: Date,
) {
  await getDb()
    .update(conversations)
    .set({
      agentBusyUntil: null,
      agentSyncedAt: syncedUntil,
      agentTranscript: sql`${conversations.agentTranscript} || ${JSON.stringify(transcriptAppend)}::jsonb`,
    })
    .where(eq(conversations.id, conversationId));
}

export async function deleteConversationByContact(channel: ConversationChannel, contactPhone: string) {
  await getDb()
    .delete(conversations)
    .where(and(eq(conversations.channel, channel), eq(conversations.contactPhone, normalizePhone(contactPhone))));
}

export async function releaseAgentLockWithoutProgress(conversationId: string) {
  await getDb()
    .update(conversations)
    .set({ agentBusyUntil: null })
    .where(eq(conversations.id, conversationId));
}
