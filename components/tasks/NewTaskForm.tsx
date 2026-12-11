"use client";

import { Plus } from "lucide-react";
import { useActionState } from "react";
import { createTaskAction } from "@/actions/tasks";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextField } from "@/components/ui/TextField";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = {};

export function NewTaskForm() {
  const [state, formAction] = useActionState(createTaskAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:items-start">
      <TextField
        name="title"
        label="Nueva tarea"
        placeholder="Ej.: Llamar al distribuidor de Necochea"
        maxLength={200}
        required
        errors={errors?.title}
      />
      <TextField name="dueOn" type="date" label="Para cuándo" hint="Opcional" errors={errors?.dueOn} />
      <SubmitButton pendingLabel="Agregando…" className="sm:mt-6.5">
        <Plus aria-hidden />
        Agregar
      </SubmitButton>
    </form>
  );
}
