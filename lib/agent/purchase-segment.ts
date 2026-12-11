import type { Customer, CustomerSegment } from "@/lib/db/schema";
import { countCustomerOrders } from "./agent-queries";

export async function resolveKnownSegment(customer: Customer): Promise<CustomerSegment | null> {
  if (customer.segment !== "retail") return customer.segment;
  const previousOrders = await countCustomerOrders(customer.id);
  return previousOrders > 0 ? customer.segment : null;
}
