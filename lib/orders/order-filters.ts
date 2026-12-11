import { z } from "zod";
import {
  orderStatusEnum,
  orderTypeEnum,
  type OrderStatus,
  type OrderType,
} from "@/lib/db/schema";

export interface OrderFilters {
  status?: OrderStatus;
  type?: OrderType;
  search?: string;
}

const searchParamsSchema = z.object({
  estado: z.enum(orderStatusEnum.enumValues).optional().catch(undefined),
  tipo: z.enum(orderTypeEnum.enumValues).optional().catch(undefined),
  q: z.string().trim().max(80).optional().catch(undefined),
});

export function parseOrderFilters(searchParams: Record<string, string | string[] | undefined>): OrderFilters {
  const { estado, tipo, q } = searchParamsSchema.parse(searchParams);
  return { status: estado, type: tipo, search: q || undefined };
}

export function buildOrderFilterHref(filters: OrderFilters): string {
  const params = new URLSearchParams();
  if (filters.status) params.set("estado", filters.status);
  if (filters.type) params.set("tipo", filters.type);
  if (filters.search) params.set("q", filters.search);
  const query = params.toString();
  return query ? `/pedidos?${query}` : "/pedidos";
}
