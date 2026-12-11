"use client";

import { Send } from "lucide-react";
import { useActionState } from "react";
import { sendAdminMessageAction } from "@/actions/conversations";
import { inputClasses } from "@/components/ui/field-styles";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = {};

export function AdminComposer({ conversationId }: { conversationId: string }) {
  const [state, formAction] = useActionState(sendAdminMessageAction.bind(null, conversationId), initialState);
  const bodyError = state.fieldErrors?.body?.[0];

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="admin-message-body" className="sr-only">
        Mensaje para el cliente
      </label>
      <div className="flex items-end gap-2">
        <textarea
          id="admin-message-body"
          name="body"
          rows={2}
          maxLength={2000}
          required
          placeholder="Escribile al cliente…"
          aria-invalid={Boolean(bodyError) || undefined}
          className={`${inputClasses} resize-none`}
        />
        <SubmitButton pendingLabel="Enviando…" className="shrink-0">
          <Send aria-hidden />
          Enviar
        </SubmitButton>
      </div>
      {bodyError && <p className="text-sm text-brand-deep">{bodyError}</p>}
    </form>
  );
}
