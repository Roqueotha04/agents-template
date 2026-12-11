import { randomUUID } from "node:crypto";
import { and, eq, inArray, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  orderEvents,
  orderItems,
  orders,
  products,
  type OrderStatus,
  type OrderType,
} from "@/lib/db/schema";
import type { Actor } from "./actor";
import { OrderRuleError } from "./order-errors";
import type { OrderInput, OrderLineInput } from "./order-schema";
import { calculateTotalCents, resolveUnitPriceCents } from "./pricing";
import { canEditItems, canTransition } from "./status";
import { ORDER_STATUS_LABELS } from "./labels";
import { holdsStock, stockMovementFor, type StockMovement } from "./stock-movements";
import { isCheckViolation } from "@/lib/db/errors";
import { checkStockAvailability, describeStockShortages } from "@/lib/products/stock";

async function priceOrderLines(orderId: string, lines: readonly OrderLineInput[], orderType: OrderType) {
  const productIds = lines.map((line) => line.productId);
  const catalog = await getDb()
    .select()
    .from(products)
    .where(and(inArray(products.id, productIds), eq(products.isActive, true)));

  return lines.map((line) => {
    const product = catalog.find((candidate) => candidate.id === line.productId);
    if (!product) throw new OrderRuleError("Uno de los productos no existe o está pausado");
    return {
      orderId,
      productId: product.id,
      productName: product.name,
      quantity: line.quantity,
      unitPriceCents: resolveUnitPriceCents(product, orderType),
    };
  });
}

function stockMovementStatement(movement: StockMovement) {
  if (movement === "none") return sql``;
  const operator = movement === "reserve" ? sql.raw("-") : sql.raw("+");
  return sql`, stock_movement as (
        update products
        set stock_units = products.stock_units ${operator} order_items.quantity, updated_at = now()
        from order_items, updated_order
        where order_items.order_id = updated_order.id and products.id = order_items.product_id
      )`;
}

function adjustStockForOrderItems(orderId: string, movement: Exclude<StockMovement, "none">) {
  const delta = movement === "reserve" ? sql`- ${orderItems.quantity}` : sql`+ ${orderItems.quantity}`;
  return getDb()
    .update(products)
    .set({ stockUnits: sql`${products.stockUnits} ${delta}` })
    .from(orderItems)
    .where(and(eq(orderItems.orderId, orderId), eq(products.id, orderItems.productId)));
}

async function assertOrderStockAvailable(orderId: string) {
  const lines = await getDb()
    .select({ productId: orderItems.productId, quantity: orderItems.quantity })
    .from(orderItems)
    .where(eq(orderItems.orderId, orderId));
  const shortages = describeStockShortages(await checkStockAvailability(lines));
  if (shortages) throw new OrderRuleError(`No hay stock suficiente: ${shortages}`);
}

async function withStockGuard<Result>(operation: () => Promise<Result>): Promise<Result> {
  try {
    return await operation();
  } catch (error) {
    if (isCheckViolation(error)) {
      throw new OrderRuleError("No hay stock suficiente para este pedido; revisá el stock de los productos");
    }
    throw error;
  }
}

async function findOrderStatusSnapshot(orderId: string) {
  const [order] = await getDb()
    .select({ status: orders.status, type: orders.type })
    .from(orders)
    .where(eq(orders.id, orderId));
  if (!order) throw new OrderRuleError("El pedido no existe");
  return order;
}

export async function createOrder(input: OrderInput, actor: Actor) {
  const orderId = randomUUID();
  const pricedLines = await priceOrderLines(orderId, input.lines, input.type);
  const db = getDb();

  const [createdOrders] = await db.batch([
    db
      .insert(orders)
      .values({
        id: orderId,
        customerId: input.customerId,
        type: input.type,
        channel: input.channel,
        deliveryAddress: input.deliveryAddress,
        notes: input.notes,
        totalCents: calculateTotalCents(pricedLines),
      })
      .returning({ id: orders.id, number: orders.number }),
    db.insert(orderItems).values(pricedLines),
    db.insert(orderEvents).values({
      orderId,
      kind: "created",
      toStatus: "pending",
      actorType: actor.type,
      actorName: actor.name,
    }),
  ]);

  return createdOrders[0];
}

export async function changeOrderStatus(
  orderId: string,
  toStatus: OrderStatus,
  actor: Actor,
  note: string | null = null,
) {
  const { status: fromStatus } = await findOrderStatusSnapshot(orderId);
  if (!canTransition(fromStatus, toStatus)) {
    throw new OrderRuleError(
      `Un pedido ${ORDER_STATUS_LABELS[fromStatus].toLowerCase()} no puede pasar a ${ORDER_STATUS_LABELS[toStatus].toLowerCase()}`,
    );
  }

  const movement = stockMovementFor(fromStatus, toStatus);
  if (movement === "reserve") await assertOrderStockAvailable(orderId);

  const result = await withStockGuard(() =>
    getDb().execute(sql`
      with updated_order as (
        update ${orders}
        set status = ${toStatus}, updated_at = now()
        where ${orders.id} = ${orderId} and ${orders.status} = ${fromStatus}
        returning id
      )${stockMovementStatement(movement)}
      insert into ${orderEvents} (order_id, kind, from_status, to_status, actor_type, actor_name, note)
      select id,
        'status_changed'::order_event_kind,
        ${fromStatus}::order_status,
        ${toStatus}::order_status,
        ${actor.type}::actor_type,
        ${actor.name},
        ${note}
      from updated_order
      returning order_id
    `),
  );

  if (result.rows.length === 0) {
    throw new OrderRuleError("Alguien cambió este pedido recién; recargá la página y probá de nuevo");
  }
}

export async function replaceOrderItems(
  orderId: string,
  lines: readonly OrderLineInput[],
  actor: Actor,
  note: string | null = null,
) {
  const order = await findOrderStatusSnapshot(orderId);
  if (!canEditItems(order.status)) {
    throw new OrderRuleError("Solo se pueden modificar productos de pedidos pendientes o confirmados");
  }

  const pricedLines = await priceOrderLines(orderId, lines, order.type);
  const db = getDb();
  const itemReplacement = [
    db.delete(orderItems).where(eq(orderItems.orderId, orderId)),
    db.insert(orderItems).values(pricedLines),
    db
      .update(orders)
      .set({ totalCents: calculateTotalCents(pricedLines) })
      .where(eq(orders.id, orderId)),
    db.insert(orderEvents).values({
      orderId,
      kind: "items_updated",
      actorType: actor.type,
      actorName: actor.name,
      note,
    }),
  ] as const;

  if (!holdsStock(order.status)) {
    await db.batch(itemReplacement);
    return;
  }

  await withStockGuard(() =>
    db.batch([
      adjustStockForOrderItems(orderId, "release"),
      ...itemReplacement,
      adjustStockForOrderItems(orderId, "reserve"),
    ]),
  );
}

export async function addOrderNote(orderId: string, note: string, actor: Actor) {
  await getDb().insert(orderEvents).values({
    orderId,
    kind: "note_added",
    actorType: actor.type,
    actorName: actor.name,
    note,
  });
}
