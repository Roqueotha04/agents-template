import { z } from "zod";
import {
  checkbox,
  optionalNonNegativeInteger,
  optionalPriceInCents,
  optionalText,
  requiredPriceInCents,
  requiredText,
} from "@/lib/validation";

const requiredStockUnits = requiredText("Ingresá el stock en unidades").pipe(
  z.coerce
    .number<string>({ error: "Tiene que ser un número" })
    .int({ error: "Tiene que ser un número entero" })
    .nonnegative({ error: "El stock no puede ser negativo" }),
);

export const productInputSchema = z.object({
  name: requiredText("Ingresá el nombre del producto"),
  description: optionalText,
  caffeineMg: optionalNonNegativeInteger,
  volumeMl: optionalNonNegativeInteger,
  retailPriceCents: requiredPriceInCents,
  wholesalePriceCents: optionalPriceInCents,
  imageUrl: optionalText.pipe(
    z
      .union([z.url(), z.string().regex(/^\/[\w\-./]+$/)], {
        error: "Usá un link (https://…) o una ruta del sitio (/productos/foto.webp)",
      })
      .nullable(),
  ),
  stockUnits: requiredStockUnits,
  isActive: checkbox,
});

export type ProductInput = z.infer<typeof productInputSchema>;

export function parseProductForm(formData: FormData) {
  return productInputSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    caffeineMg: formData.get("caffeineMg"),
    volumeMl: formData.get("volumeMl"),
    retailPriceCents: formData.get("retailPrice"),
    wholesalePriceCents: formData.get("wholesalePrice"),
    imageUrl: formData.get("imageUrl"),
    stockUnits: formData.get("stockUnits"),
    isActive: formData.get("isActive"),
  });
}
