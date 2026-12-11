"use client";

import { useActionState } from "react";
import { saveProduct } from "@/actions/products";
import { FormMessage } from "@/components/ui/FormMessage";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { TextField } from "@/components/ui/TextField";
import type { Product } from "@/lib/db/schema";
import { centsToPesos } from "@/lib/format";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = {};

export function ProductForm({ product }: { product?: Product }) {
  const [state, formAction] = useActionState(saveProduct.bind(null, product?.id ?? null), initialState);
  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormMessage message={state.message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Nombre" required defaultValue={product?.name} errors={errors?.name} />
        <TextField
          name="slug"
          label="Slug"
          placeholder="latte-caramelo"
          hint="Identificador corto que usa el bot. Si lo dejás vacío, se arma con el nombre."
          autoCapitalize="none"
          spellCheck={false}
          defaultValue={product?.slug ?? ""}
          errors={errors?.slug}
        />
        <TextField
          name="imageUrl"
          label="Foto"
          placeholder="https://…"
          defaultValue={product?.imageUrl ?? ""}
          errors={errors?.imageUrl}
        />
        <TextField
          name="retailPrice"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          label="Precio minorista por unidad ($)"
          required
          defaultValue={product ? centsToPesos(product.retailPriceCents) : ""}
          errors={errors?.retailPriceCents}
        />
        <TextField
          name="wholesalePrice"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          label="Precio mayorista por unidad ($)"
          hint="Si lo dejás vacío, se usa el minorista."
          defaultValue={product?.wholesalePriceCents ? centsToPesos(product.wholesalePriceCents) : ""}
          errors={errors?.wholesalePriceCents}
        />
        <TextField
          name="caffeineMg"
          type="number"
          inputMode="numeric"
          min={0}
          label="Cafeína (mg)"
          defaultValue={product?.caffeineMg ?? ""}
          errors={errors?.caffeineMg}
        />
        <TextField
          name="volumeMl"
          type="number"
          inputMode="numeric"
          min={0}
          label="Contenido (ml)"
          defaultValue={product?.volumeMl ?? ""}
          errors={errors?.volumeMl}
        />
        {!product && (
          <TextField
            name="stockUnits"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            label="Stock inicial (unidades)"
            hint="Después lo movés desde Reponer, en la ficha del producto."
            required
            errors={errors?.stockUnits}
          />
        )}
        <TextAreaField
          name="description"
          label="Descripción"
          defaultValue={product?.description ?? ""}
          className="sm:col-span-2"
        />
      </div>
      <label className="flex items-center gap-3 text-sm font-medium text-ink">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={product?.isActive ?? true}
          className="size-4 rounded accent-ink"
        />
        Disponible para pedidos
      </label>
      <div className="flex justify-end">
        <SubmitButton pendingLabel="Guardando…">{product ? "Guardar cambios" : "Crear producto"}</SubmitButton>
      </div>
    </form>
  );
}
