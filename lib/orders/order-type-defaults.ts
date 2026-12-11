import type { CustomerSegment, OrderType } from "@/lib/db/schema";

const ORDER_TYPE_BY_SEGMENT: Record<CustomerSegment, OrderType> = {
  retail: "retail",
  wholesale: "wholesale",
  distributor: "distribution",
};

export function defaultOrderTypeFor(segment: CustomerSegment): OrderType {
  return ORDER_TYPE_BY_SEGMENT[segment];
}
