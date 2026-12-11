"use client";

import { Minus, Plus } from "lucide-react";
import { useActionState } from "react";
import { adjustStock } from "@/actions/products";
import { FormMessage } from "@/components/ui/FormMessage";
import { Notice } from "@/components/ui/Notice";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { TextField } from "@/components/ui/TextField";
import type { StockAdjustmentState } from "@/lib/products/stock-adjustment-state";

const initialState: StockAdjustmentState = {};

export function StockAdjustmentForm({ productId }: { productId: string }) {
  const [state, formAction] = useActionState(adjustStock.bind(null, productId), initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormMessage message={state.message} />
      <TextField
        name="units"
        type="number"
        inputMode="numeric"
        min={1}
        step={1}
        label="Unidades"
        placeholder="Ej.: 120"
        required
        errors={state.fieldErrors?.units}
      />
      <div className="grid grid-cols-2 gap-2">
        <SubmitButton name="direction" value="restock" pendingLabel="Reponiendo…">
          <Plus aria-hidden />
          Reponer
        </SubmitButton>
        <SubmitButton name="direction" value="withdraw" variant="secondary" pendingLabel="Descontando…">
          <Minus aria-hidden />
          Descontar
        </SubmitButton>
      </div>
      {state.updatedStockUnits !== undefined && (
        <Notice tone="success" className="tabular-nums">
          Listo: ahora hay {state.updatedStockUnits.toLocaleString("es-AR")} unidades.
        </Notice>
      )}
    </form>
  );
}
