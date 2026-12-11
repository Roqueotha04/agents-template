import { z } from "zod";
import { optionalText, requiredText } from "@/lib/validation";

export const taskInputSchema = z.object({
  title: requiredText("Escribí qué hay que hacer").pipe(
    z.string().max(200, { error: "Usá 200 caracteres como máximo" }),
  ),
  dueOn: optionalText.pipe(z.iso.date({ error: "Elegí una fecha válida" }).nullable()),
});

export type TaskInput = z.infer<typeof taskInputSchema>;

export function parseTaskForm(formData: FormData) {
  return taskInputSchema.safeParse({
    title: formData.get("title"),
    dueOn: formData.get("dueOn"),
  });
}
