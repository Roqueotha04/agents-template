import "server-only";
import { and, asc, count, desc, eq, gte, ilike, ne, or, sql, sum } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  customers,
  orderEvents,
  orderItems,
  orders,
  type OrderStatus,
} from "@/lib/db/schema";
import type { OrderFilters } from "./order-filters";

const orderSummaryColumns = {
  id: orders.id,
  number: orders.number,
  type: orders.type,
  channel: orders.channel,
  status: orders.status,
  totalCents: orders.totalCents,
  createdAt: orders.createdAt,
  customerName: customers.name,
};

export type OrderSummary = Awaited<ReturnType<typeof listOrders>>[number];

function buildSearchCondition(search: string) {
  const pattern = `%${search}%`;
  return or(
    ilike(customers.name, pattern),
    ilike(customers.phone, pattern),
    sql`cast(${orders.number} as text) like ${`%${search.replace(/\D/g, "")}%`}`,
  );
}

export async function listOrders(filters: OrderFilters = {}) {
  const conditions = and(
    filters.status ? eq(orders.status, filters.status) : undefined,
    filters.type ? eq(orders.type, filters.type) : undefined,
    filters.search ? buildSearchCondition(filters.search) : undefined,
  );

  return getDb()
    .select(orderSummaryColumns)
    .from(orders)
    .innerJoin(customers, eq(orders.customerId, customers.id))
    .where(conditions)
    .orderBy(desc(orders.createdAt))
    .limit(200);
}

export async function findOrderDetail(orderId: string) {
  const db = getDb();
  const [orderWithCustomer] = await db
    .select({ order: orders, customer: customers })
    .from(orders)
    .innerJoin(customers, eq(orders.customerId, customers.id))
    .where(eq(orders.id, orderId));

  if (!orderWithCustomer) return null;

  const [items, events] = await Promise.all([
    db.select().from(orderItems).where(eq(orderItems.orderId, orderId)).orderBy(asc(orderItems.productName)),
    db.select().from(orderEvents).where(eq(orderEvents.orderId, orderId)).orderBy(desc(orderEvents.createdAt)),
  ]);

  return { ...orderWithCustomer, items, events };
}

export async function countPendingOrders() {
  const [result] = await getDb().select({ total: count() }).from(orders).where(eq(orders.status, "pending"));
  return result?.total ?? 0;
}

const startOfCurrentMonthInArgentina = sql`date_trunc('month', now() at time zone 'America/Argentina/Buenos_Aires') at time zone 'America/Argentina/Buenos_Aires'`;

export async function countOrdersByStatus(): Promise<Partial<Record<OrderStatus, number>>> {
  const statusCounts = await getDb()
    .select({ status: orders.status, total: count() })
    .from(orders)
    .groupBy(orders.status);
  return Object.fromEntries(statusCounts.map(({ status, total }) => [status, total]));
}

export async function getDashboardSummary() {
  const db = getDb();
  const [countByStatus, [monthTotals], recentOrders] = await Promise.all([
    countOrdersByStatus(),
    db
      .select({ orderCount: count(), revenueCents: sum(orders.totalCents).mapWith(Number) })
      .from(orders)
      .where(and(ne(orders.status, "cancelled"), gte(orders.createdAt, startOfCurrentMonthInArgentina))),
    db
      .select(orderSummaryColumns)
      .from(orders)
      .innerJoin(customers, eq(orders.customerId, customers.id))
      .orderBy(desc(orders.createdAt))
      .limit(6),
  ]);

  return {
    countByStatus,
    monthOrderCount: monthTotals?.orderCount ?? 0,
    monthRevenueCents: monthTotals?.revenueCents ?? 0,
    recentOrders,
  };
}
