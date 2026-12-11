import "server-only";
import { and, asc, count, desc, eq, ne, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  conversationMessages,
  conversations,
  customers,
  orders,
  type ConversationChannel,
} from "@/lib/db/schema";
import { normalizePhone } from "@/lib/customers/contact-normalization";
import type { ConversationFilter } from "./conversation-filters";

const RECENT_ORDERS_LIMIT = 8;

function filterCondition(filter: ConversationFilter) {
  if (filter === "needs_human") return eq(conversations.needsHuman, true);
  if (filter === "bot") return eq(conversations.mode, "bot");
  if (filter === "human") return eq(conversations.mode, "human");
  if (filter === "closed") return eq(conversations.mode, "closed");
  return ne(conversations.mode, "closed");
}

const lastMessagePreview = sql<string | null>`(
  select ${conversationMessages.body} from ${conversationMessages}
  where ${conversationMessages.conversationId} = ${conversations.id}
  order by ${conversationMessages.createdAt} desc limit 1
)`;

export type ConversationSummary = Awaited<ReturnType<typeof listConversations>>[number];

export async function listConversations(filter: ConversationFilter = "all") {
  return getDb()
    .select({
      id: conversations.id,
      channel: conversations.channel,
      contactPhone: conversations.contactPhone,
      contactName: conversations.contactName,
      customerName: customers.name,
      mode: conversations.mode,
      needsHuman: conversations.needsHuman,
      unreadCount: conversations.unreadCount,
      lastMessageAt: conversations.lastMessageAt,
      lastMessage: lastMessagePreview,
    })
    .from(conversations)
    .leftJoin(customers, eq(conversations.customerId, customers.id))
    .where(filterCondition(filter))
    .orderBy(desc(conversations.lastMessageAt))
    .limit(200);
}

export async function countConversationsNeedingHuman() {
  const [result] = await getDb()
    .select({ total: count() })
    .from(conversations)
    .where(eq(conversations.needsHuman, true));
  return result?.total ?? 0;
}

async function listConversationMessages(conversationId: string) {
  return getDb()
    .select()
    .from(conversationMessages)
    .where(eq(conversationMessages.conversationId, conversationId))
    .orderBy(asc(conversationMessages.createdAt));
}

async function listCustomerRecentOrders(customerId: string | null) {
  if (!customerId) return [];
  return getDb()
    .select({
      id: orders.id,
      number: orders.number,
      status: orders.status,
      totalCents: orders.totalCents,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(eq(orders.customerId, customerId))
    .orderBy(desc(orders.createdAt))
    .limit(RECENT_ORDERS_LIMIT);
}

export async function findConversationDetail(conversationId: string) {
  const [row] = await getDb()
    .select({ conversation: conversations, customer: customers })
    .from(conversations)
    .leftJoin(customers, eq(conversations.customerId, customers.id))
    .where(eq(conversations.id, conversationId));
  if (!row) return null;

  const [messages, recentOrders] = await Promise.all([
    listConversationMessages(conversationId),
    listCustomerRecentOrders(row.conversation.customerId),
  ]);

  return { ...row, messages, recentOrders };
}

export async function findConversationByContact(channel: ConversationChannel, contactPhone: string) {
  const [conversation] = await getDb()
    .select()
    .from(conversations)
    .where(and(eq(conversations.channel, channel), eq(conversations.contactPhone, normalizePhone(contactPhone))));
  if (!conversation) return null;
  return { conversation, messages: await listConversationMessages(conversation.id) };
}
