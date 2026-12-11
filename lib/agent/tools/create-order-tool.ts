import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { createCheckoutLink } from "@/lib/checkout/checkout-links";
import { appendSystemMessage } from "@/lib/conversations/conversation-mutations";
import type { Customer } from "@/lib/db/schema";
import { createOrder } from "@/lib/orders/order-mutations";
import { countTotalUnits, resolveOrderTypeForPurchase } from "@/lib/orders/order-type-rules";
import { checkStockAvailability, type StockRequestLine } from "@/lib/products/stock";
import { AGENT_ACTOR } from "../agent-config";
import type { AgentContext } from "../agent-context";
import { findCustomerOrderByNumber } from "../agent-queries";
import { describeOrderForAgent } from "../order-summary";
import { resolveKnownSegment } from "../purchase-segment";
import { requestedLinesSchema, resolveRequestedLines } from "../requested-lines";
import { describeStockChecks, hasStockProblems } from "../stock-report";
import { findIdentifiedCustomer, UNIDENTIFIED_CUSTOMER_PROBLEM } from "./identified-customer";
import { guardOrderRules, toolProblem, toolResult } from "./tool-result";

const createOrderSchema = z.object({
  lineas: requestedLinesSchema,
  direccion_entrega: z.string().describe("Dirección de entrega confirmada con el cliente"),
  notas: z.string().optional().describe("Aclaraciones del cliente para la entrega, si las hay"),
});

type CreateOrderInput = z.infer<typeof createOrderSchema>;

async function placeOrder(
  customer: Customer,
  lines: StockRequestLine[],
  input: CreateOrderInput,
  context: AgentContext,
) {
  const knownSegment = await resolveKnownSegment(customer);
  return createOrder(
    {
      customerId: customer.id,
      type: resolveOrderTypeForPurchase(knownSegment, countTotalUnits(lines)),
      channel: context.channel,
      deliveryAddress: input.direccion_entrega.trim() || customer.address,
      notes: input.notas?.trim() || null,
      lines,
    },
    AGENT_ACTOR,
  );
}

async function createOrderForCustomer(input: CreateOrderInput, context: AgentContext): Promise<string> {
  const customer = await findIdentifiedCustomer(context);
  if (!customer) return toolProblem(UNIDENTIFIED_CUSTOMER_PROBLEM);
  if (!customer.dni) return toolProblem("Falta el DNI del cliente: pedíselo y usá registrar_cliente");

  const { lines, problems } = await resolveRequestedLines(input.lineas);
  if (problems.length > 0) return toolProblem(problems.join(". "));

  const checks = await checkStockAvailability(lines);
  if (hasStockProblems(checks)) return toolResult({ creado: false, stock: describeStockChecks(checks) });

  const createdOrder = await placeOrder(customer, lines, input, context);
  const checkoutLink = await createCheckoutLink(createdOrder.id);
  await appendSystemMessage(
    context.conversationId,
    `Pedido #${createdOrder.number} creado por el bot · pendiente de confirmación`,
    createdOrder.id,
  );
  const order = await findCustomerOrderByNumber(customer.id, createdOrder.number);

  return toolResult({
    creado: true,
    pedido: order ? describeOrderForAgent(order) : { numero: createdOrder.number },
    link_confirmacion: checkoutLink.url,
  });
}

export function buildCreateOrderTool(context: AgentContext) {
  return betaZodTool({
    name: "crear_pedido",
    description:
      "Crea el pedido del cliente identificado, en estado pendiente, y devuelve el resumen con precios y el link para que el cliente lo confirme. Usala solo cuando el cliente ya aceptó productos, cantidades y dirección de entrega.",
    inputSchema: createOrderSchema,
    strict: true,
    run: (input) => guardOrderRules(() => createOrderForCustomer(input, context)),
  });
}
