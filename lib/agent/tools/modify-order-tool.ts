import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { ORDER_CODE_EXAMPLE } from "@/lib/brand";
import { findOrCreateActiveCheckoutLink } from "@/lib/checkout/checkout-links";
import { appendSystemMessage } from "@/lib/conversations/conversation-mutations";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { replaceOrderItems } from "@/lib/orders/order-mutations";
import { canEditItems } from "@/lib/orders/status";
import { holdsStock } from "@/lib/orders/stock-movements";
import { checkStockAvailability, type StockCheckLine, type StockRequestLine } from "@/lib/products/stock";
import { AGENT_ACTOR } from "../agent-config";
import type { AgentContext } from "../agent-context";
import { findCustomerOrderByNumber, type OrderWithItems } from "../agent-queries";
import { describeOrderForAgent } from "../order-summary";
import { requestedLinesSchema, resolveRequestedLines } from "../requested-lines";
import { describeStockChecks, hasStockProblems } from "../stock-report";
import { UNIDENTIFIED_CUSTOMER_PROBLEM } from "./identified-customer";
import { guardOrderRules, toolProblem, toolResult } from "./tool-result";

const modifyOrderSchema = z.object({
  numero: z.number().describe(`Número del pedido; para el código ${ORDER_CODE_EXAMPLE} es 12`),
  lineas: requestedLinesSchema.describe("Cómo tiene que quedar el pedido completo, con todos sus productos"),
});

type ModifyOrderInput = z.infer<typeof modifyOrderSchema>;

function creditUnitsHeldByOrder(checks: StockCheckLine[], order: OrderWithItems): StockCheckLine[] {
  if (!holdsStock(order.status)) return checks;
  return checks.map((check) => {
    const heldUnits = order.items.find((item) => item.productId === check.productId)?.quantity ?? 0;
    const available = check.available + heldUnits;
    return { ...check, available, isAvailable: check.requested <= available };
  });
}

async function checkStockForOrderUpdate(lines: StockRequestLine[], order: OrderWithItems) {
  return creditUnitsHeldByOrder(await checkStockAvailability(lines), order);
}

async function checkoutLinkWhilePending(order: OrderWithItems): Promise<string | null> {
  if (order.status !== "pending") return null;
  const checkoutLink = await findOrCreateActiveCheckoutLink(order.id);
  return checkoutLink.url;
}

async function modifyCustomerOrder(customerId: string, input: ModifyOrderInput, context: AgentContext) {
  const order = await findCustomerOrderByNumber(customerId, input.numero);
  if (!order) return toolProblem("No encontré ese pedido entre los pedidos de este cliente");
  if (!canEditItems(order.status)) {
    return toolResult({
      modificado: false,
      motivo: `El pedido está ${ORDER_STATUS_LABELS[order.status].toLowerCase()} y ya no se puede modificar`,
    });
  }

  const { lines, problems } = await resolveRequestedLines(input.lineas);
  if (problems.length > 0) return toolProblem(problems.join(". "));

  const checks = await checkStockForOrderUpdate(lines, order);
  if (hasStockProblems(checks)) return toolResult({ modificado: false, stock: describeStockChecks(checks) });

  await replaceOrderItems(order.id, lines, AGENT_ACTOR, "Modificado por el cliente desde el chat");
  await appendSystemMessage(context.conversationId, `Pedido #${order.number} modificado por el bot`, order.id);
  const updatedOrder = await findCustomerOrderByNumber(customerId, input.numero);

  return toolResult({
    modificado: true,
    pedido: describeOrderForAgent(updatedOrder ?? order),
    link_confirmacion: await checkoutLinkWhilePending(order),
  });
}

export function buildModifyOrderTool(context: AgentContext) {
  return betaZodTool({
    name: "modificar_pedido",
    description:
      "Reemplaza los productos de un pedido del cliente identificado. Solo funciona con pedidos pendientes o confirmados. Pasá el pedido completo como tiene que quedar.",
    inputSchema: modifyOrderSchema,
    strict: true,
    run: (input) => {
      const customerId = context.customerId;
      if (!customerId) return toolProblem(UNIDENTIFIED_CUSTOMER_PROBLEM);
      return guardOrderRules(() => modifyCustomerOrder(customerId, input, context));
    },
  });
}
