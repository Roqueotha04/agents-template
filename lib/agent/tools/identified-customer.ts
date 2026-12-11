import type { Customer } from "@/lib/db/schema";
import { findCustomerById } from "@/lib/customers/customer-identity";
import type { AgentContext } from "../agent-context";

export const UNIDENTIFIED_CUSTOMER_PROBLEM =
  "Todavía no hay un cliente identificado: pedile el DNI y usá identificar_cliente";

export async function findIdentifiedCustomer(context: AgentContext): Promise<Customer | null> {
  return context.customerId ? findCustomerById(context.customerId) : null;
}
