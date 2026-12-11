import type { Customer } from "@/lib/db/schema";
import { normalizePhone } from "@/lib/customers/contact-normalization";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";
import type { AgentContext } from "../agent-context";

function isContactPhoneOf(customer: Customer, context: AgentContext): boolean {
  return customer.phone === normalizePhone(context.contactPhone);
}

export function describeCustomerForAgent(customer: Customer, context: AgentContext) {
  const ownsContactPhone = isContactPhoneOf(customer, context);
  return {
    nombre: customer.name,
    segmento: CUSTOMER_SEGMENT_LABELS[customer.segment],
    tiene_dni: Boolean(customer.dni),
    ciudad: ownsContactPhone ? customer.city : null,
    direccion_registrada: ownsContactPhone ? customer.address : null,
  };
}
