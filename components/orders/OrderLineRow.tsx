"use client";

import { inputClasses } from "@/components/ui/field-styles";
import { formatCurrency } from "@/lib/format";
import type { CatalogProduct, EditableOrderLine } from "./order-form-types";

interface OrderLineRowProps {
  line: EditableOrderLine;
  lineNumber: number;
  products: readonly CatalogProduct[];
  unitPriceCents: number | null;
  canRemove: boolean;
  onChange: (changes: Partial<Omit<EditableOrderLine, "key">>) => void;
  onRemove: () => void;
}

export function OrderLineRow({
  line,
  lineNumber,
  products,
  unitPriceCents,
  canRemove,
  onChange,
  onRemove,
}: OrderLineRowProps) {
  const productFieldId = `line-${line.key}-product`;
  const quantityFieldId = `line-${line.key}-quantity`;
  const subtotal = unitPriceCents === null ? null : unitPriceCents * line.quantity;

  return (
    <li className="grid grid-cols-[1fr_6rem] gap-x-3 gap-y-2 rounded-control border border-line bg-muted/50 p-3 sm:grid-cols-[1fr_7rem_8rem_auto] sm:items-end">
      <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
        <label htmlFor={productFieldId} className="text-xs font-medium text-ink-soft">
          Producto {lineNumber}
        </label>
        <select
          id={productFieldId}
          value={line.productId}
          onChange={(event) => onChange({ productId: event.target.value })}
          className={inputClasses}
        >
          <option value="">Elegí un sabor</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor={quantityFieldId} className="text-xs font-medium text-ink-soft">
          Unidades
        </label>
        <input
          id={quantityFieldId}
          type="number"
          inputMode="numeric"
          min={1}
          value={line.quantity}
          onChange={(event) => onChange({ quantity: Math.max(1, Number(event.target.value) || 1) })}
          className={`${inputClasses} tabular-nums`}
        />
      </div>
      <p className="self-center text-right font-medium text-ink tabular-nums sm:self-end sm:pb-2.5">
        {subtotal === null ? "—" : formatCurrency(subtotal)}
      </p>
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="col-span-2 justify-self-start text-sm font-medium text-brand-deep hover:underline sm:col-span-1 sm:pb-2.5"
        >
          Quitar
        </button>
      )}
    </li>
  );
}
