import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { ORDER_CODE_EXAMPLE } from "@/lib/brand";
import { RECENT_ORDERS_LIMIT } from "../agent-config";
import type { AgentContext } from "../agent-context";
import { findCustomerOrderByNumber, listRecentCustomerOrders } from "../agent-queries";
import { describeOrderForAgent } from "../order-summary";
import { UNIDENTIFIED_CUSTOMER_PROBLEM } from "./identified-customer";
import { toolProblem, toolResult } from "./tool-result";

async function lookupOrders(customerId: string, orderNumber: number | undefined): Promise<string> {
  if (orderNumber === undefined) {
    const recentOrders = await listRecentCustomerOrders(customerId, RECENT_ORDERS_LIMIT);
    return toolResult({ pedidos: recentOrders.map(describeOrderForAgent) });
  }
  const order = await findCustomerOrderByNumber(customerId, orderNumber);
  if (!order) return toolProblem("No encontré ese pedido entre los pedidos de este cliente");
  return toolResult({ pedidos: [describeOrderForAgent(order)] });
}

export function buildLookupOrderTool(context: AgentContext) {
  return betaZodTool({
    name: "consultar_pedido",
    description:
      "Consulta el estado y el detalle de los pedidos del cliente identificado. Sin número, devuelve sus últimos pedidos.",
    inputSchema: z.object({
      numero: z.number().optional().describe(`Número del pedido; para el código ${ORDER_CODE_EXAMPLE} es 12`),
    }),
    strict: true,
    run: async ({ numero }) => {
      if (!context.customerId) return toolProblem(UNIDENTIFIED_CUSTOMER_PROBLEM);
      return lookupOrders(context.customerId, numero);
    },
  });
}
