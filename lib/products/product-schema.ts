import { z } from "zod";
import {
  checkbox,
  optionalNonNegativeInteger,
  optionalPriceInCents,
  optionalText,
  requiredPriceInCents,
  requiredText,
} from "@/lib/validation";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const wholeUnits = (requiredMessage: string) =>
  requiredText(requiredMessage).pipe(
    z.coerce
      .number<string>({ error: "Tiene que ser un número" })
      .int({ error: "Tiene que ser un número entero" }),
  );

const optionalSlug = optionalText.pipe(
  z
    .string()
    .max(80, { error: "Usá 80 caracteres como máximo" })
    .regex(SLUG_PATTERN, { error: "Solo minúsculas, números y guiones (ej.: latte-caramelo)" })
    .nullable(),
);

export const productDetailsSchema = z.object({
  name: requiredText("Ingresá el nombre del producto"),
  slug: optionalSlug,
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
  isActive: checkbox,
});

export const newProductSchema = productDetailsSchema.extend({
  stockUnits: wholeUnits("Ingresá el stock inicial").pipe(
    z.number().nonnegative({ error: "El stock no puede ser negativo" }),
  ),
});

export const STOCK_ADJUSTMENT_DIRECTIONS = ["restock", "withdraw"] as const;

export const stockAdjustmentSchema = z.object({
  units: wholeUnits("Ingresá cuántas unidades").pipe(
    z.number().positive({ error: "Tiene que ser al menos 1 unidad" }),
  ),
  direction: z.enum(STOCK_ADJUSTMENT_DIRECTIONS, { error: "Elegí si reponés o descontás" }),
});

export type ProductDetailsInput = z.infer<typeof productDetailsSchema>;
export type NewProductInput = z.infer<typeof newProductSchema>;
export type StockAdjustment = z.infer<typeof stockAdjustmentSchema>;

function readProductDetailsFields(formData: FormData) {
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    caffeineMg: formData.get("caffeineMg"),
    volumeMl: formData.get("volumeMl"),
    retailPriceCents: formData.get("retailPrice"),
    wholesalePriceCents: formData.get("wholesalePrice"),
    imageUrl: formData.get("imageUrl"),
    isActive: formData.get("isActive"),
  };
}

export function parseProductDetailsForm(formData: FormData) {
  return productDetailsSchema.safeParse(readProductDetailsFields(formData));
}

export function parseNewProductForm(formData: FormData) {
  return newProductSchema.safeParse({
    ...readProductDetailsFields(formData),
    stockUnits: formData.get("stockUnits"),
  });
}

export function parseStockAdjustmentForm(formData: FormData) {
  return stockAdjustmentSchema.safeParse({
    units: formData.get("units"),
    direction: formData.get("direction"),
  });
}
