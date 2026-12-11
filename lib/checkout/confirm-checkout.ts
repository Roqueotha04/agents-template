import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { checkoutLinks, conversations, orders } from "@/lib/db/schema";
import { appendSystemMessage } from "@/lib/conversations/conversation-mutations";
import type { Actor } from "@/lib/orders/actor";
import { OrderRuleError } from "@/lib/orders/order-errors";
import { changeOrderStatus } from "@/lib/orders/order-mutations";
import { resolveCheckoutState } from "./checkout-state";

const CHECKOUT_ACTOR: Actor = { type: "chatbot", name: "Cliente vía link de checkout" };

const CHECKOUT_STATE_ERRORS = {
  confirmed: "Este pedido ya está confirmado.",
  expired: "El link venció. Pedile uno nuevo al bot por WhatsApp.",
  cancelled: "Este pedido fue cancelado.",
  unavailable: "Este link no es válido.",
} as const;

async function findCheckoutContext(token: string) {
  const [row] = await getDb()
    .select({
      link: checkoutLinks,
      orderStatus: orders.status,
      orderNumber: orders.number,
      customerId: orders.customerId,
    })
    .from(checkoutLinks)
    .innerJoin(orders, eq(checkoutLinks.orderId, orders.id))
    .where(eq(checkoutLinks.token, token));
  return row ?? null;
}

async function notifyCustomerConversations(customerId: string, orderId: string, orderNumber: number) {
  const linkedConversations = await getDb()
    .select({ id: conversations.id })
    .from(conversations)
    .where(eq(conversations.customerId, customerId));
  await Promise.all(
    linkedConversations.map((conversation) =>
      appendSystemMessage(conversation.id, `Pedido #${orderNumber} confirmado por el cliente desde el link`, orderId),
    ),
  );
}

export async function confirmOrderFromCheckout(token: string) {
  const context = await findCheckoutContext(token);
  if (!context) throw new OrderRuleError(CHECKOUT_STATE_ERRORS.unavailable);

  const state = resolveCheckoutState(context.link, context.orderStatus);
  if (state !== "ready") throw new OrderRuleError(CHECKOUT_STATE_ERRORS[state]);

  await changeOrderStatus(context.link.orderId, "confirmed", CHECKOUT_ACTOR, "Confirmado por el cliente desde el link");
  await getDb()
    .update(checkoutLinks)
    .set({ usedAt: new Date() })
    .where(and(eq(checkoutLinks.id, context.link.id), isNull(checkoutLinks.usedAt)));
  await notifyCustomerConversations(context.customerId, context.link.orderId, context.orderNumber);

  return { orderId: context.link.orderId, orderNumber: context.orderNumber };
}
