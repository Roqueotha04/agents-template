"use client";

import { useActionState, useState } from "react";
import { createOrderAction } from "@/actions/orders";
import { FormMessage } from "@/components/ui/FormMessage";
import { SelectField } from "@/components/ui/SelectField";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { OrderType } from "@/lib/db/schema";
import type { FormState } from "@/lib/form-state";
import { ORDER_CHANNEL_LABELS, ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import { defaultOrderTypeFor } from "@/lib/orders/order-type-defaults";
import { toSelectOptions } from "@/lib/select-options";
import type { CatalogProduct, CustomerOption } from "./order-form-types";
import { OrderLinesEditor } from "./OrderLinesEditor";

const initialState: FormState = {};
const typeOptions = toSelectOptions(ORDER_TYPE_LABELS);
const channelOptions = toSelectOptions(ORDER_CHANNEL_LABELS);

interface OrderFormProps {
  customers: readonly CustomerOption[];
  products: readonly CatalogProduct[];
  preselectedCustomerId?: string;
}

export function OrderForm({ customers, products, preselectedCustomerId }: OrderFormProps) {
  const [state, formAction] = useActionState(createOrderAction, initialState);
  const preselectedCustomer = customers.find((customer) => customer.id === preselectedCustomerId);

  const [customerId, setCustomerId] = useState(preselectedCustomer?.id ?? "");
  const [orderType, setOrderType] = useState<OrderType>(
    preselectedCustomer ? defaultOrderTypeFor(preselectedCustomer.segment) : "retail",
  );
  const [deliveryAddress, setDeliveryAddress] = useState(preselectedCustomer?.address ?? "");

  function selectCustomer(nextCustomerId: string) {
    setCustomerId(nextCustomerId);
    const customer = customers.find((candidate) => candidate.id === nextCustomerId);
    if (!customer) return;
    setOrderType(defaultOrderTypeFor(customer.segment));
    setDeliveryAddress(customer.address ?? "");
  }

  const customerOptions = customers.map((customer) => ({ value: customer.id, label: customer.name }));

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormMessage message={state.message} />
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField
          name="customerId"
          label="Cliente"
          placeholder="Elegí un cliente"
          options={customerOptions}
          value={customerId}
          onChange={(event) => selectCustomer(event.target.value)}
          errors={state.fieldErrors?.customerId}
          className="sm:col-span-3"
        />
        <SelectField
          name="type"
          label="Tipo de pedido"
          options={typeOptions}
          value={orderType}
          onChange={(event) => setOrderType(event.target.value as OrderType)}
          hint="Mayorista y distribución usan el precio mayorista."
          errors={state.fieldErrors?.type}
        />
        <SelectField
          name="channel"
          label="Canal"
          options={channelOptions}
          defaultValue="admin_panel"
          errors={state.fieldErrors?.channel}
        />
        <TextField
          name="deliveryAddress"
          label="Dirección de entrega"
          value={deliveryAddress}
          onChange={(event) => setDeliveryAddress(event.target.value)}
          placeholder="Calle, número, ciudad"
        />
      </div>

      <OrderLinesEditor products={products} orderType={orderType} errors={state.fieldErrors?.lines} />

      <TextAreaField
        name="notes"
        label="Notas"
        placeholder="Horario de entrega, cómo armar los packs, lo que haga falta"
      />

      <div className="flex justify-end">
        <SubmitButton pendingLabel="Guardando pedido…">Crear pedido</SubmitButton>
      </div>
    </form>
  );
}
