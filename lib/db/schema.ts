import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  customType,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const customerSegmentEnum = pgEnum("customer_segment", [
  "retail",
  "wholesale",
  "distributor",
]);

export const orderTypeEnum = pgEnum("order_type", [
  "retail",
  "wholesale",
  "distribution",
]);

export const orderChannelEnum = pgEnum("order_channel", [
  "admin_panel",
  "whatsapp",
  "instagram",
  "web",
  "phone",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "preparing",
  "in_transit",
  "delivered",
  "cancelled",
]);

export const orderEventKindEnum = pgEnum("order_event_kind", [
  "created",
  "status_changed",
  "items_updated",
  "note_added",
]);

export const actorTypeEnum = pgEnum("actor_type", ["admin", "chatbot", "system", "assistant"]);

export const conversationChannelEnum = pgEnum("conversation_channel", ["whatsapp", "instagram"]);

export const conversationModeEnum = pgEnum("conversation_mode", ["bot", "human", "closed"]);

export const messageAuthorEnum = pgEnum("message_author", ["customer", "agent", "admin", "system"]);

export const faqCategoryEnum = pgEnum("faq_category", [
  "envios",
  "pagos",
  "producto",
  "mayoristas",
  "general",
]);

const tsvector = customType<{ data: string }>({
  dataType() {
    return "tsvector";
  },
});

const timestamps = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const admins = pgTable("admins", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  name: text().notNull(),
  passwordHash: text().notNull(),
  ...timestamps,
});

export const products = pgTable(
  "products",
  {
    id: uuid().primaryKey().defaultRandom(),
    slug: text().notNull().unique(),
    name: text().notNull(),
    description: text(),
    caffeineMg: integer(),
    volumeMl: integer(),
    retailPriceCents: integer().notNull(),
    wholesalePriceCents: integer(),
    imageUrl: text(),
    stockUnits: integer().notNull().default(0),
    isActive: boolean().notNull().default(true),
    ...timestamps,
  },
  (table) => [check("products_stock_units_non_negative", sql`${table.stockUnits} >= 0`)],
);

export const stockAdjustments = pgTable(
  "stock_adjustments",
  {
    id: uuid().primaryKey().defaultRandom(),
    productId: uuid()
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    deltaUnits: integer().notNull(),
    resultingStockUnits: integer().notNull(),
    reason: text(),
    actorType: actorTypeEnum().notNull(),
    actorName: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("stock_adjustments_product_idx").on(table.productId, table.createdAt)],
);

export const customers = pgTable(
  "customers",
  {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    segment: customerSegmentEnum().notNull().default("retail"),
    phone: text().unique(),
    instagramHandle: text().unique(),
    dni: text().unique(),
    email: text(),
    address: text(),
    city: text(),
    notes: text(),
    ...timestamps,
  },
  (table) => [index("customers_name_idx").on(table.name)],
);

export const orders = pgTable(
  "orders",
  {
    id: uuid().primaryKey().defaultRandom(),
    number: integer().notNull().unique().generatedAlwaysAsIdentity(),
    customerId: uuid()
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    type: orderTypeEnum().notNull(),
    channel: orderChannelEnum().notNull(),
    status: orderStatusEnum().notNull().default("pending"),
    deliveryAddress: text(),
    notes: text(),
    totalCents: integer().notNull(),
    ...timestamps,
  },
  (table) => [
    index("orders_status_idx").on(table.status),
    index("orders_customer_idx").on(table.customerId),
    index("orders_created_at_idx").on(table.createdAt),
  ],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid().primaryKey().defaultRandom(),
    orderId: uuid()
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid()
      .notNull()
      .references(() => products.id, { onDelete: "restrict" }),
    productName: text().notNull(),
    quantity: integer().notNull(),
    unitPriceCents: integer().notNull(),
  },
  (table) => [index("order_items_order_idx").on(table.orderId)],
);

export const orderEvents = pgTable(
  "order_events",
  {
    id: uuid().primaryKey().defaultRandom(),
    orderId: uuid()
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    kind: orderEventKindEnum().notNull(),
    fromStatus: orderStatusEnum(),
    toStatus: orderStatusEnum(),
    actorType: actorTypeEnum().notNull(),
    actorName: text().notNull(),
    note: text(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("order_events_order_idx").on(table.orderId)],
);

export const faqEntries = pgTable(
  "faq_entries",
  {
    id: uuid().primaryKey().defaultRandom(),
    question: text().notNull(),
    answer: text().notNull(),
    keywords: text().notNull().default(""),
    category: faqCategoryEnum().notNull().default("general"),
    isActive: boolean().notNull().default(true),
    search: tsvector().generatedAlwaysAs(
      sql`to_tsvector('spanish', question || ' ' || keywords || ' ' || answer)`,
    ),
    ...timestamps,
  },
  (table) => [index("faq_entries_search_idx").using("gin", table.search)],
);

export const conversations = pgTable(
  "conversations",
  {
    id: uuid().primaryKey().defaultRandom(),
    channel: conversationChannelEnum().notNull(),
    contactPhone: text().notNull(),
    contactName: text(),
    customerId: uuid().references(() => customers.id, { onDelete: "set null" }),
    mode: conversationModeEnum().notNull().default("bot"),
    needsHuman: boolean().notNull().default(false),
    handoffReason: text(),
    agentTranscript: jsonb().$type<unknown[]>().notNull().default([]),
    agentBusyUntil: timestamp({ withTimezone: true }),
    agentSyncedAt: timestamp({ withTimezone: true, precision: 3 }),
    lastMessageAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    unreadCount: integer().notNull().default(0),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("conversations_channel_contact_idx").on(table.channel, table.contactPhone),
    index("conversations_last_message_idx").on(table.lastMessageAt),
  ],
);

export const conversationMessages = pgTable(
  "conversation_messages",
  {
    id: uuid().primaryKey().defaultRandom(),
    conversationId: uuid()
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    author: messageAuthorEnum().notNull(),
    body: text().notNull(),
    orderId: uuid().references(() => orders.id, { onDelete: "set null" }),
    createdAt: timestamp({ withTimezone: true, precision: 3 }).notNull().defaultNow(),
  },
  (table) => [index("conversation_messages_conversation_idx").on(table.conversationId, table.createdAt)],
);

export const checkoutLinks = pgTable(
  "checkout_links",
  {
    id: uuid().primaryKey().defaultRandom(),
    token: text().notNull().unique(),
    orderId: uuid()
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    usedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("checkout_links_order_idx").on(table.orderId)],
);

export const tasks = pgTable(
  "tasks",
  {
    id: uuid().primaryKey().defaultRandom(),
    title: text().notNull(),
    dueOn: date({ mode: "string" }),
    completedAt: timestamp({ withTimezone: true }),
    createdByName: text().notNull(),
    ...timestamps,
  },
  (table) => [index("tasks_completed_at_idx").on(table.completedAt)],
);

export type Product = typeof products.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type OrderEvent = typeof orderEvents.$inferSelect;
export type CustomerSegment = (typeof customerSegmentEnum.enumValues)[number];
export type OrderType = (typeof orderTypeEnum.enumValues)[number];
export type OrderChannel = (typeof orderChannelEnum.enumValues)[number];
export type OrderStatus = (typeof orderStatusEnum.enumValues)[number];
export type ActorType = (typeof actorTypeEnum.enumValues)[number];
export type FaqEntry = typeof faqEntries.$inferSelect;
export type FaqCategory = (typeof faqCategoryEnum.enumValues)[number];
export type Conversation = typeof conversations.$inferSelect;
export type ConversationMessage = typeof conversationMessages.$inferSelect;
export type ConversationChannel = (typeof conversationChannelEnum.enumValues)[number];
export type ConversationMode = (typeof conversationModeEnum.enumValues)[number];
export type MessageAuthor = (typeof messageAuthorEnum.enumValues)[number];
export type CheckoutLink = typeof checkoutLinks.$inferSelect;
export type Task = typeof tasks.$inferSelect;
