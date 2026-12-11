import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { isValidDni } from "@/lib/customers/contact-normalization";
import { findCustomerByDniOrPhone } from "@/lib/customers/customer-identity";
import { linkConversationCustomer } from "@/lib/conversations/conversation-mutations";
import type { AgentContext } from "../agent-context";
import { describeCustomerForAgent } from "./customer-profile";
import { toolProblem, toolResult } from "./tool-result";

export function buildIdentifyCustomerTool(context: AgentContext) {
  return betaZodTool({
    name: "identificar_cliente",
    description:
      "Busca al cliente por DNI o, si no pasás DNI, por el teléfono de esta conversación. Si lo encuentra, lo vincula a la conversación.",
    inputSchema: z.object({
      dni: z.string().optional().describe("DNI del cliente, solo números"),
    }),
    strict: true,
    run: async ({ dni }) => {
      if (dni && !isValidDni(dni)) return toolProblem("El DNI tiene que tener 7 u 8 números");
      const customer = await findCustomerByDniOrPhone({ dni, phone: context.contactPhone });
      if (!customer) {
        return toolResult({ encontrado: false, siguiente_paso: "Pedile nombre, dirección y ciudad y usá registrar_cliente" });
      }
      context.customerId = customer.id;
      await linkConversationCustomer(context.conversationId, customer.id);
      return toolResult({ encontrado: true, cliente: describeCustomerForAgent(customer, context) });
    },
  });
}
