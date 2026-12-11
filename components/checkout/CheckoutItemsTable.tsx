import { formatCurrency } from "@/lib/format";

interface CheckoutItem {
  productName: string;
  quantity: number;
  unitPriceCents: number;
}

interface CheckoutItemsTableProps {
  items: readonly CheckoutItem[];
  totalCents: number;
}

export function CheckoutItemsTable({ items, totalCents }: CheckoutItemsTableProps) {
  const totalUnits = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">Productos del pedido</caption>
      <thead>
        <tr className="border-b border-line text-xs text-ink-faint">
          <th scope="col" className="pb-2 font-medium">Producto</th>
          <th scope="col" className="pb-2 text-right font-medium">Cant.</th>
          <th scope="col" className="hidden pb-2 text-right font-semibold sm:table-cell">Precio x unidad</th>
          <th scope="col" className="pb-2 text-right font-medium">Subtotal</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {items.map((item, position) => (
          <tr key={`${position}-${item.productName}`}>
            <td className="py-3">
              <span className="font-medium text-ink">{item.productName}</span>
              <span className="block text-xs text-ink-soft tabular-nums sm:hidden">
                {formatCurrency(item.unitPriceCents)} c/u
              </span>
            </td>
            <td className="py-3 text-right tabular-nums">{item.quantity}</td>
            <td className="hidden py-3 text-right text-ink-soft tabular-nums sm:table-cell">
              {formatCurrency(item.unitPriceCents)}
            </td>
            <td className="py-3 text-right font-medium tabular-nums">
              {formatCurrency(item.unitPriceCents * item.quantity)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t border-line-strong">
          <th scope="row" className="pt-3 font-semibold">Total</th>
          <td className="pt-3 text-right font-semibold tabular-nums">{totalUnits}</td>
          <td className="hidden sm:table-cell" />
          <td className="pt-3 text-right text-lg font-semibold tracking-tight tabular-nums">
            {formatCurrency(totalCents)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
