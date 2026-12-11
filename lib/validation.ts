import { z } from "zod";

function blankToNull(value: unknown): unknown {
  if (value === null || value === undefined) return null;
  if (typeof value === "string" && value.trim() === "") return null;
  return typeof value === "string" ? value.trim() : value;
}

export const optionalText = z.preprocess(blankToNull, z.string().nullable());

export const requiredText = (message: string) =>
  z.string({ error: message }).trim().min(1, { error: message });

export const optionalNonNegativeInteger = z.preprocess(
  blankToNull,
  z.coerce.number().int({ error: "Tiene que ser un número entero" }).nonnegative().nullable(),
);

const pesosToCentsNumber = (pesos: number) => Math.round(pesos * 100);

export const requiredPriceInCents = z.coerce
  .number({ error: "Ingresá un precio" })
  .positive({ error: "El precio tiene que ser mayor a 0" })
  .transform(pesosToCentsNumber);

export const optionalPriceInCents = z.preprocess(
  blankToNull,
  z.coerce
    .number()
    .positive({ error: "El precio tiene que ser mayor a 0" })
    .transform(pesosToCentsNumber)
    .nullable(),
);

export const checkbox = z.preprocess((value) => value === "on" || value === "true", z.boolean());
