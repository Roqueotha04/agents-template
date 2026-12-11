import { z } from "zod";
import { customerSegmentEnum } from "@/lib/db/schema";
import { optionalText, requiredText } from "@/lib/validation";
import { normalizeDni, normalizeInstagramHandle, normalizePhone } from "./contact-normalization";

export const customerInputSchema = z
  .object({
    name: requiredText("Ingresá el nombre del cliente"),
    segment: z.enum(customerSegmentEnum.enumValues, { error: "Elegí un tipo de cliente" }),
    phone: optionalText.pipe(
      z
        .string()
        .regex(/^\+?[\d\s()-]{8,20}$/, { error: "Usá el formato +54 9 223 555 1234" })
        .transform(normalizePhone)
        .nullable(),
    ),
    instagramHandle: optionalText.transform((handle) =>
      handle ? normalizeInstagramHandle(handle) : null,
    ),
    dni: optionalText.pipe(
      z
        .string()
        .transform(normalizeDni)
        .pipe(z.string().regex(/^\d{7,8}$/, { error: "El DNI tiene 7 u 8 números" }))
        .nullable(),
    ),
    email: optionalText.pipe(z.email({ error: "Email inválido" }).nullable()),
    address: optionalText,
    city: optionalText,
    notes: optionalText,
  })
  .refine((customer) => customer.phone || customer.instagramHandle, {
    error: "Cargá al menos un teléfono o un Instagram para poder contactarlo",
    path: ["phone"],
  });

export type CustomerInput = z.infer<typeof customerInputSchema>;

export function parseCustomerForm(formData: FormData) {
  return customerInputSchema.safeParse({
    name: formData.get("name"),
    segment: formData.get("segment"),
    phone: formData.get("phone"),
    instagramHandle: formData.get("instagramHandle"),
    dni: formData.get("dni"),
    email: formData.get("email"),
    address: formData.get("address"),
    city: formData.get("city"),
    notes: formData.get("notes"),
  });
}
