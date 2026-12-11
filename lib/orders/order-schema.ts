import { z } from "zod";
import {
  orderChannelEnum,
  orderStatusEnum,
  orderTypeEnum,
} from "@/lib/db/schema";
import { optionalText } from "@/lib/validation";
import { MAX_UNITS_PER_ORDER_LINE } from "./order-limits";

export const orderLineSchema = z.object({
  productId: z.uuid({ error: "Elegí un producto" }),
  quantity: z.coerce
    .number()
    .int({ error: "La cantidad tiene que ser entera" })
    .positive({ error: "La cantidad tiene que ser mayor a 0" })
    .max(MAX_UNITS_PER_ORDER_LINE, { error: `Máximo ${MAX_UNITS_PER_ORDER_LINE} unidades por producto` }),
});

export const orderLinesSchema = z
  .array(orderLineSchema)
  .min(1, { error: "Agregá al menos un producto" })
  .refine(
    (lines) => new Set(lines.map((line) => line.productId)).size === lines.length,
    { error: "Cada producto puede aparecer una sola vez; sumá la cantidad en una línea" },
  );

export const orderInputSchema = z.object({
  customerId: z.uuid({ error: "Elegí un cliente" }),
  type: z.enum(orderTypeEnum.enumValues, { error: "Elegí el tipo de pedido" }),
  channel: z.enum(orderChannelEnum.enumValues, { error: "Elegí el canal" }),
  deliveryAddress: optionalText,
  notes: optionalText,
  lines: orderLinesSchema,
});

export const statusChangeSchema = z.object({
  toStatus: z.enum(orderStatusEnum.enumValues),
  note: optionalText,
});

export type OrderLineInput = z.infer<typeof orderLineSchema>;
export type OrderInput = z.infer<typeof orderInputSchema>;

function parseLinesField(formData: FormData): unknown {
  try {
    return JSON.parse(String(formData.get("lines") ?? "[]"));
  } catch {
    return [];
  }
}

export function parseOrderForm(formData: FormData) {
  return orderInputSchema.safeParse({
    customerId: formData.get("customerId"),
    type: formData.get("type"),
    channel: formData.get("channel"),
    deliveryAddress: formData.get("deliveryAddress"),
    notes: formData.get("notes"),
    lines: parseLinesField(formData),
  });
}

export function parseOrderLinesForm(formData: FormData) {
  return orderLinesSchema.safeParse(parseLinesField(formData));
}
