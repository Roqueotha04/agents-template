import "server-only";
import { asc, desc, eq, ilike, or } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { customers, orders } from "@/lib/db/schema";

export async function listCustomers(searchTerm?: string) {
  const pattern = `%${searchTerm ?? ""}%`;
  const matchesSearch = searchTerm
    ? or(
        ilike(customers.name, pattern),
        ilike(customers.phone, pattern),
        ilike(customers.instagramHandle, pattern),
        ilike(customers.city, pattern),
        ilike(customers.dni, pattern),
      )
    : undefined;

  return getDb().select().from(customers).where(matchesSearch).orderBy(asc(customers.name));
}

export async function findCustomerById(customerId: string) {
  const [customer] = await getDb().select().from(customers).where(eq(customers.id, customerId));
  return customer ?? null;
}

export async function listCustomerOrders(customerId: string) {
  return getDb()
    .select()
    .from(orders)
    .where(eq(orders.customerId, customerId))
    .orderBy(desc(orders.createdAt));
}

export async function listCustomerOptions() {
  return getDb()
    .select({
      id: customers.id,
      name: customers.name,
      segment: customers.segment,
      address: customers.address,
    })
    .from(customers)
    .orderBy(asc(customers.name));
}
