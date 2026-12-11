import { z } from "zod";

export interface FormState {
  fieldErrors?: Record<string, string[] | undefined>;
  message?: string;
}

export function toFieldErrors(error: z.ZodError): FormState {
  return {
    fieldErrors: z.flattenError(error).fieldErrors as FormState["fieldErrors"],
    message: "Revisá los campos marcados.",
  };
}
