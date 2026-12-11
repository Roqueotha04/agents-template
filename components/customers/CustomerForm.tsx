"use client";

import { useActionState } from "react";
import { saveCustomer } from "@/actions/customers";
import { FormMessage } from "@/components/ui/FormMessage";
import { SelectField } from "@/components/ui/SelectField";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { Customer } from "@/lib/db/schema";
import type { FormState } from "@/lib/form-state";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";
import { toSelectOptions } from "@/lib/select-options";

const initialState: FormState = {};
const segmentOptions = toSelectOptions(CUSTOMER_SEGMENT_LABELS);

export function CustomerForm({ customer }: { customer?: Customer }) {
  const [state, formAction] = useActionState(saveCustomer.bind(null, customer?.id ?? null), initialState);
  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormMessage message={state.message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Nombre o negocio" required defaultValue={customer?.name} errors={errors?.name} />
        <SelectField
          name="segment"
          label="Tipo de cliente"
          options={segmentOptions}
          defaultValue={customer?.segment ?? "retail"}
          errors={errors?.segment}
        />
        <TextField
          name="phone"
          type="tel"
          label="WhatsApp"
          placeholder="+54 9 223 555 1234"
          defaultValue={customer?.phone ?? ""}
          hint="Con código de país: así el chatbot lo reconoce."
          errors={errors?.phone}
        />
        <TextField
          name="instagramHandle"
          label="Instagram"
          placeholder="@cafeteria"
          defaultValue={customer?.instagramHandle ?? ""}
          errors={errors?.instagramHandle}
        />
        <TextField
          name="dni"
          label="DNI"
          inputMode="numeric"
          autoComplete="off"
          hint="Solo números"
          defaultValue={customer?.dni ?? ""}
          errors={errors?.dni}
        />
        <TextField name="email" type="email" label="Email" defaultValue={customer?.email ?? ""} errors={errors?.email} />
        <TextField name="city" label="Ciudad" defaultValue={customer?.city ?? ""} />
        <TextField
          name="address"
          label="Dirección de entrega habitual"
          defaultValue={customer?.address ?? ""}
          className="sm:col-span-2"
        />
        <TextAreaField
          name="notes"
          label="Notas internas"
          defaultValue={customer?.notes ?? ""}
          placeholder="Días de reparto, sabores que más rotan, contacto del encargado"
          className="sm:col-span-2"
        />
      </div>
      <div className="flex justify-end">
        <SubmitButton pendingLabel="Guardando…">{customer ? "Guardar cambios" : "Crear cliente"}</SubmitButton>
      </div>
    </form>
  );
}
