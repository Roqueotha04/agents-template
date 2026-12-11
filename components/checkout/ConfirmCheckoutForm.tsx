"use client";

import { useActionState } from "react";
import { confirmCheckoutAction } from "@/actions/checkout";
import { FormMessage } from "@/components/ui/FormMessage";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = {};

export function ConfirmCheckoutForm({ token }: { token: string }) {
  const [state, formAction] = useActionState(confirmCheckoutAction.bind(null, token), initialState);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <FormMessage message={state.message} />
      <SubmitButton pendingLabel="Confirmando…" className="h-12 w-full text-base">
        Confirmar pedido
      </SubmitButton>
      <p className="text-center text-xs text-ink-faint">
        Al confirmar, el equipo te escribe por WhatsApp con los datos de pago y entrega.
      </p>
    </form>
  );
}
