import type { Product } from "@/lib/db/schema";
import { ProductMobileRow } from "./ProductMobileRow";
import { ProductTableRow } from "./ProductTableRow";

const COLUMN_HEADERS = [
  { label: "Producto", className: "pl-5 pr-3 text-left", isLabelVisible: true },
  { label: "Slug", className: "px-3 text-left", isLabelVisible: true },
  { label: "Minorista", className: "px-3 text-right", isLabelVisible: true },
  { label: "Mayorista", className: "px-3 text-right", isLabelVisible: true },
  { label: "Stock", className: "px-3 text-left", isLabelVisible: true },
  { label: "Estado", className: "px-3 text-left", isLabelVisible: true },
  { label: "Acciones", className: "pl-3 pr-5 text-right", isLabelVisible: false },
] as const;

export function ProductTable({ products }: { products: readonly Product[] }) {
  return (
    <section aria-label="Productos" className="surface-card overflow-hidden">
      <table className="hidden w-full text-sm md:table">
        <thead className="border-b border-line bg-muted/50">
          <tr>
            {COLUMN_HEADERS.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={`py-2.5 text-xs font-medium text-ink-faint ${column.className}`}
              >
                <span className={column.isLabelVisible ? "" : "sr-only"}>{column.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <ProductTableRow key={product.id} product={product} />
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-line md:hidden">
        {products.map((product) => (
          <ProductMobileRow key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
