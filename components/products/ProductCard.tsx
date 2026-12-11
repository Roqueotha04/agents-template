import Link from "next/link";
import type { Product } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";
import { ProductThumbnail } from "./ProductThumbnail";
import { StockBadge } from "./StockBadge";

export function ProductCard({ product }: { product: Product }) {
  const specs = [product.volumeMl && `${product.volumeMl} ml`, product.caffeineMg && `${product.caffeineMg} mg cafeína`]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={`/productos/${product.id}`}
      className={`group surface-card flex gap-4 p-4 transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-raised ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <ProductThumbnail imageUrl={product.imageUrl} name={product.name} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-ink">{product.name}</h2>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <StockBadge stockUnits={product.stockUnits} />
            {!product.isActive && (
              <span className="rounded-full bg-ink/8 px-2 py-0.5 text-xs font-medium text-ink-soft">Pausado</span>
            )}
          </div>
        </div>
        {specs && <p className="text-xs text-ink-faint">{specs}</p>}
        <dl className="mt-2 flex gap-5 text-sm">
          <div>
            <dt className="text-xs text-ink-faint">Minorista</dt>
            <dd className="font-medium tabular-nums">{formatCurrency(product.retailPriceCents)}</dd>
          </div>
          {product.wholesalePriceCents && (
            <div>
              <dt className="text-xs text-ink-faint">Mayorista</dt>
              <dd className="font-medium tabular-nums">{formatCurrency(product.wholesalePriceCents)}</dd>
            </div>
          )}
        </dl>
      </div>
    </Link>
  );
}
