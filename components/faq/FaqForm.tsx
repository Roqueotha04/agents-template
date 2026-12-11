"use client";

import { useActionState } from "react";
import { saveFaqEntryAction } from "@/actions/faq";
import { FormMessage } from "@/components/ui/FormMessage";
import { SelectField } from "@/components/ui/SelectField";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { FaqEntry } from "@/lib/db/schema";
import { FAQ_CATEGORY_LABELS } from "@/lib/faq/faq-labels";
import type { FormState } from "@/lib/form-state";
import { toSelectOptions } from "@/lib/select-options";

const initialState: FormState = {};
const categoryOptions = toSelectOptions(FAQ_CATEGORY_LABELS);

export function FaqForm({ faqEntry }: { faqEntry?: FaqEntry }) {
  const [state, formAction] = useActionState(saveFaqEntryAction.bind(null, faqEntry?.id ?? null), initialState);
  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormMessage message={state.message} />
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <TextField
          name="question"
          label="Pregunta"
          required
          maxLength={300}
          placeholder="¿Envían a todo el país?"
          defaultValue={faqEntry?.question}
          errors={errors?.question}
        />
        <SelectField
          name="category"
          label="Categoría"
          options={categoryOptions}
          defaultValue={faqEntry?.category ?? "general"}
          errors={errors?.category}
        />
        <TextAreaField
          name="answer"
          label="Respuesta"
          required
          rows={4}
          maxLength={2000}
          hint="Corta y cálida, como la mandarías por WhatsApp."
          defaultValue={faqEntry?.answer}
          errors={errors?.answer}
          className="sm:col-span-2"
        />
        <TextAreaField
          name="keywords"
          label="Palabras clave"
          rows={2}
          maxLength={500}
          placeholder="envio envíos mandan despachan interior provincias"
          hint="Sinónimos y otras formas de preguntarlo, separadas por espacios. Ayudan al agente a encontrarla."
          defaultValue={faqEntry?.keywords}
          errors={errors?.keywords}
          className="sm:col-span-2"
        />
      </div>
      <label className="flex items-center gap-3 text-sm font-medium text-ink">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={faqEntry?.isActive ?? true}
          className="size-4 rounded accent-ink"
        />
        Activa: el agente puede usar esta respuesta
      </label>
      <div className="flex justify-end">
        <SubmitButton pendingLabel="Guardando…">{faqEntry ? "Guardar cambios" : "Agregar pregunta"}</SubmitButton>
      </div>
    </form>
  );
}
