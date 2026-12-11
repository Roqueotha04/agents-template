import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { isValidDni } from "@/lib/customers/contact-normalization";
import { upsertChatbotCustomer } from "@/lib/customers/customer-identity";
import { linkConversationCustomer } from "@/lib/conversations/conversation-mutations";
import { isUniqueViolation } from "@/lib/db/errors";
import type { AgentContext } from "../agent-context";
import { describeCustomerForAgent } from "./customer-profile";
import { toolProblem, toolResult } from "./tool-result";

const registerCustomerSchema = z.object({
  nombre: z.string().describe("Nombre y apellido"),
  dni: z.string().describe("DNI, solo números"),
  direccion: z.string().describe("Calle, número y piso o depto si corresponde"),
  ciudad: z.string().describe("Ciudad o localidad"),
});

type RegisterCustomerInput = z.infer<typeof registerCustomerSchema>;

function findMissingField(input: RegisterCustomerInput): string | null {
  if (!input.nombre.trim()) return "Falta el nombre";
  if (!input.direccion.trim()) return "Falta la dirección";
  if (!input.ciudad.trim()) return "Falta la ciudad";
  if (!isValidDni(input.dni)) return "El DNI tiene que tener 7 u 8 números";
  return null;
}

async function registerCustomer(input: RegisterCustomerInput, context: AgentContext) {
  try {
    return await upsertChatbotCustomer({
      name: input.nombre.trim(),
      dni: input.dni,
      phone: context.contactPhone,
      address: input.direccion.trim(),
      city: input.ciudad.trim(),
    });
  } catch (error) {
    if (isUniqueViolation(error)) return null;
    throw error;
  }
}

export function buildRegisterCustomerTool(context: AgentContext) {
  return betaZodTool({
    name: "registrar_cliente",
    description:
      "Registra (o completa) al cliente con nombre, DNI, dirección y ciudad, usando el teléfono de esta conversación, y lo vincula a la conversación.",
    inputSchema: registerCustomerSchema,
    strict: true,
    run: async (input) => {
      const missingField = findMissingField(input);
      if (missingField) return toolProblem(missingField);
      const customer = await registerCustomer(input, context);
      if (!customer) {
        return toolProblem("Ese DNI o teléfono ya está asociado a otro cliente; derivá la consulta a una persona");
      }
      context.customerId = customer.id;
      await linkConversationCustomer(context.conversationId, customer.id);
      return toolResult({ registrado: true, cliente: describeCustomerForAgent(customer, context) });
    },
  });
}
