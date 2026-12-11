"use client";

import { useActionState } from "react";
import { addOrderNoteAction } from "@/actions/orders";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextAreaField } from "@/components/ui/TextAreaField";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = {};

export function OrderNoteForm({ orderId }: { orderId: string }) {
  const [state, formAction] = useActionState(addOrderNoteAction.bind(null, orderId), initialState);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <TextAreaField
        name="note"
        label="Agregar nota al historial"
        rows={2}
        placeholder="Ej: el cliente pidió que entreguen después de las 15"
        errors={state.fieldErrors?.note}
      />
      <div className="flex justify-end">
        <SubmitButton variant="secondary" pendingLabel="Guardando…">
          Guardar nota
        </SubmitButton>
      </div>
    </form>
  );
}
