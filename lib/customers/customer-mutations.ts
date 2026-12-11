import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { customers } from "@/lib/db/schema";
import type { CustomerInput } from "./customer-schema";

export async function createCustomer(input: CustomerInput) {
  const [customer] = await getDb()
    .insert(customers)
    .values(input)
    .returning({ id: customers.id });
  return customer;
}

export async function updateCustomer(customerId: string, input: CustomerInput) {
  await getDb().update(customers).set(input).where(eq(customers.id, customerId));
}
