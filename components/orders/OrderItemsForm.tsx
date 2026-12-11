"use client";

import { useActionState } from "react";
import { updateOrderItemsAction } from "@/actions/orders";
import { FormMessage } from "@/components/ui/FormMessage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { OrderType } from "@/lib/db/schema";
import type { FormState } from "@/lib/form-state";
import type { CatalogProduct, EditableOrderLine } from "./order-form-types";
import { OrderLinesEditor } from "./OrderLinesEditor";

const initialState: FormState = {};

interface OrderItemsFormProps {
  orderId: string;
  orderType: OrderType;
  products: readonly CatalogProduct[];
  currentLines: readonly Omit<EditableOrderLine, "key">[];
}

export function OrderItemsForm({ orderId, orderType, products, currentLines }: OrderItemsFormProps) {
  const [state, formAction] = useActionState(updateOrderItemsAction.bind(null, orderId), initialState);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormMessage message={state.message} />
      <OrderLinesEditor
        products={products}
        orderType={orderType}
        initialLines={currentLines}
        errors={state.fieldErrors?.lines}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <LinkButton href={`/pedidos/${orderId}`} variant="ghost">
          Volver sin cambios
        </LinkButton>
        <SubmitButton pendingLabel="Guardando…">Guardar productos</SubmitButton>
      </div>
    </form>
  );
}
