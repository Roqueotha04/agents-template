import "server-only";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { checkoutLinks, customers, orderItems, orders } from "@/lib/db/schema";
import { resolveCheckoutState } from "./checkout-state";

export async function findCheckoutByToken(token: string) {
  const [row] = await getDb()
    .select({
      link: checkoutLinks,
      order: {
        id: orders.id,
        number: orders.number,
        status: orders.status,
        type: orders.type,
        totalCents: orders.totalCents,
        deliveryAddress: orders.deliveryAddress,
      },
      customerName: customers.name,
    })
    .from(checkoutLinks)
    .innerJoin(orders, eq(checkoutLinks.orderId, orders.id))
    .innerJoin(customers, eq(orders.customerId, customers.id))
    .where(eq(checkoutLinks.token, token));
  if (!row) return null;

  const items = await getDb()
    .select({
      productName: orderItems.productName,
      quantity: orderItems.quantity,
      unitPriceCents: orderItems.unitPriceCents,
    })
    .from(orderItems)
    .where(eq(orderItems.orderId, row.order.id))
    .orderBy(asc(orderItems.productName));

  return { ...row, items, state: resolveCheckoutState(row.link, row.order.status) };
}
