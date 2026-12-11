import { and, asc, count, desc, eq, inArray, type SQL } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { orderItems, orders, products, type Order, type OrderItem } from "@/lib/db/schema";

export type OrderWithItems = Order & { items: OrderItem[] };

export type CatalogProduct = Awaited<ReturnType<typeof listActiveCatalog>>[number];

export async function listActiveCatalog() {
  return getDb()
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      description: products.description,
      caffeineMg: products.caffeineMg,
      volumeMl: products.volumeMl,
      retailPriceCents: products.retailPriceCents,
      wholesalePriceCents: products.wholesalePriceCents,
      stockUnits: products.stockUnits,
    })
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(asc(products.name));
}

export async function countCustomerOrders(customerId: string): Promise<number> {
  const [result] = await getDb()
    .select({ total: count() })
    .from(orders)
    .where(eq(orders.customerId, customerId));
  return result?.total ?? 0;
}

async function attachOrderItems(customerOrders: Order[]): Promise<OrderWithItems[]> {
  if (customerOrders.length === 0) return [];
  const items = await getDb()
    .select()
    .from(orderItems)
    .where(inArray(orderItems.orderId, customerOrders.map((order) => order.id)));
  return customerOrders.map((order) => ({
    ...order,
    items: items.filter((item) => item.orderId === order.id),
  }));
}

async function findCustomerOrders(customerId: string, filter: SQL | undefined, limit: number) {
  const customerOrders = await getDb()
    .select()
    .from(orders)
    .where(and(eq(orders.customerId, customerId), filter))
    .orderBy(desc(orders.createdAt))
    .limit(limit);
  return attachOrderItems(customerOrders);
}

export async function findCustomerOrderByNumber(
  customerId: string,
  orderNumber: number,
): Promise<OrderWithItems | null> {
  const [order] = await findCustomerOrders(customerId, eq(orders.number, orderNumber), 1);
  return order ?? null;
}

export async function listRecentCustomerOrders(customerId: string, limit: number): Promise<OrderWithItems[]> {
  return findCustomerOrders(customerId, undefined, limit);
}
