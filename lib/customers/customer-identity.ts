import { eq, or } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { customers, type Customer } from "@/lib/db/schema";
import { normalizeDni, normalizePhone } from "./contact-normalization";

export interface ChatbotCustomerInput {
  name: string;
  dni: string;
  phone: string;
  address: string | null;
  city: string | null;
}

export async function findCustomerByDniOrPhone(identity: {
  dni?: string | null;
  phone?: string | null;
}): Promise<Customer | null> {
  const dni = identity.dni ? normalizeDni(identity.dni) : null;
  const phone = identity.phone ? normalizePhone(identity.phone) : null;
  if (!dni && !phone) return null;

  const matches = await getDb()
    .select()
    .from(customers)
    .where(or(dni ? eq(customers.dni, dni) : undefined, phone ? eq(customers.phone, phone) : undefined));

  return matches.find((customer) => dni && customer.dni === dni) ?? matches[0] ?? null;
}

export async function findCustomerById(customerId: string): Promise<Customer | null> {
  const [customer] = await getDb().select().from(customers).where(eq(customers.id, customerId));
  return customer ?? null;
}

export async function upsertChatbotCustomer(input: ChatbotCustomerInput): Promise<Customer> {
  const dni = normalizeDni(input.dni);
  const phone = normalizePhone(input.phone);
  const existing = await findCustomerByDniOrPhone({ dni, phone });

  if (!existing) {
    const [created] = await getDb()
      .insert(customers)
      .values({ name: input.name, dni, phone, address: input.address, city: input.city, segment: "retail" })
      .returning();
    return created;
  }

  const [updated] = await getDb()
    .update(customers)
    .set({
      name: existing.name || input.name,
      dni: existing.dni ?? dni,
      phone: existing.phone ?? phone,
      address: input.address ?? existing.address,
      city: input.city ?? existing.city,
    })
    .where(eq(customers.id, existing.id))
    .returning();
  return updated;
}
