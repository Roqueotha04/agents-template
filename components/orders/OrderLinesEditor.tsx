"use client";

import { Plus } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { OrderType } from "@/lib/db/schema";
import { resolveUnitPriceCents } from "@/lib/orders/pricing";
import type { CatalogProduct, EditableOrderLine } from "./order-form-types";
import { OrderLineRow } from "./OrderLineRow";
import { useOrderLines } from "./useOrderLines";

interface OrderLinesEditorProps {
  products: readonly CatalogProduct[];
  orderType: OrderType;
  initialLines?: readonly Omit<EditableOrderLine, "key">[];
  errors?: string[];
}

export function OrderLinesEditor({ products, orderType, initialLines = [], errors }: OrderLinesEditorProps) {
  const { lines, addLine, removeLine, updateLine, serializedLines } = useOrderLines(initialLines);

  const unitPriceFor = (productId: string) => {
    const product = products.find((candidate) => candidate.id === productId);
    return product ? resolveUnitPriceCents(product, orderType) : null;
  };

  const totalCents = lines.reduce(
    (total, line) => total + (unitPriceFor(line.productId) ?? 0) * line.quantity,
    0,
  );
  const totalUnits = lines.reduce((total, line) => total + line.quantity, 0);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium text-ink">Productos</legend>
      <input type="hidden" name="lines" value={serializedLines} />
      <ul className="flex flex-col gap-2">
        {lines.map((line, index) => (
          <OrderLineRow
            key={line.key}
            line={line}
            lineNumber={index + 1}
            products={products}
            unitPriceCents={unitPriceFor(line.productId)}
            canRemove={lines.length > 1}
            onChange={(changes) => updateLine(line.key, changes)}
            onRemove={() => removeLine(line.key)}
          />
        ))}
      </ul>
      {errors?.[0] && <p className="text-sm text-brand-deep">{errors[0]}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          onClick={addLine}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky hover:underline"
        >
          <Plus aria-hidden className="size-4" />
          Agregar otro sabor
        </button>
        <p className="text-right">
          <span className="block text-xs text-ink-faint">{totalUnits} unidades · total estimado</span>
          <span className="text-xl font-semibold tracking-tight text-ink tabular-nums">
            {formatCurrency(totalCents)}
          </span>
        </p>
      </div>
    </fieldset>
  );
}
