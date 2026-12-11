"use client";

import { useActionState } from "react";
import { changeOrderStatusAction } from "@/actions/orders";
import { FormMessage } from "@/components/ui/FormMessage";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextField } from "@/components/ui/TextField";
import type { OrderStatus } from "@/lib/db/schema";
import type { FormState } from "@/lib/form-state";
import { ORDER_STATUS_ACTION_LABELS } from "@/lib/orders/labels";

const initialState: FormState = {};

interface OrderStatusActionsProps {
  orderId: string;
  nextStatuses: readonly OrderStatus[];
}

export function OrderStatusActions({ orderId, nextStatuses }: OrderStatusActionsProps) {
  const [state, formAction] = useActionState(changeOrderStatusAction.bind(null, orderId), initialState);
  const forwardStatuses = nextStatuses.filter((status) => status !== "cancelled");
  const canCancel = nextStatuses.includes("cancelled");

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormMessage message={state.message} />
      <TextField
        name="note"
        label="Nota del cambio (opcional)"
        placeholder="Ej: sale con el reparto del jueves"
      />
      <div className="flex flex-wrap gap-3">
        {forwardStatuses.map((status) => (
          <SubmitButton key={status} name="toStatus" value={status} pendingLabel="Actualizando…">
            {ORDER_STATUS_ACTION_LABELS[status]}
          </SubmitButton>
        ))}
        {canCancel && (
          <SubmitButton
            name="toStatus"
            value="cancelled"
            variant="danger"
            pendingLabel="Cancelando…"
            className="sm:ml-auto"
          >
            {ORDER_STATUS_ACTION_LABELS.cancelled}
          </SubmitButton>
        )}
      </div>
    </form>
  );
}
