import { z } from "zod";
import { faqCategoryEnum } from "@/lib/db/schema";
import { checkbox, requiredText } from "@/lib/validation";

export const faqInputSchema = z.object({
  question: requiredText("Escribí la pregunta").pipe(z.string().max(300)),
  answer: requiredText("Escribí la respuesta").pipe(z.string().max(2000)),
  keywords: z.string().trim().max(500).default(""),
  category: z.enum(faqCategoryEnum.enumValues, { error: "Elegí una categoría" }),
  isActive: checkbox,
});

export type FaqInput = z.infer<typeof faqInputSchema>;

export function parseFaqForm(formData: FormData) {
  return faqInputSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    keywords: formData.get("keywords") ?? "",
    category: formData.get("category"),
    isActive: formData.get("isActive"),
  });
}
