import Link from "next/link";
import type { Product } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";
import { describeProductSpecs } from "./product-specs";
import { ProductStatusPill } from "./ProductStatusPill";
import { ProductThumbnail } from "./ProductThumbnail";
import { RestockLink } from "./RestockLink";
import { StockBadge } from "./StockBadge";

export function ProductTableRow({ product }: { product: Product }) {
  const specs = describeProductSpecs(product);

  return (
    <tr className={`transition-colors hover:bg-muted/60 ${product.isActive ? "" : "text-ink-soft"}`}>
      <td className="py-3 pr-3 pl-5">
        <div className="flex items-center gap-3">
          <ProductThumbnail imageUrl={product.imageUrl} name={product.name} size="sm" />
          <div className="min-w-0">
            <Link
              href={`/productos/${product.id}`}
              className="font-medium text-ink underline-offset-4 hover:underline"
            >
              {product.name}
            </Link>
            {specs && <p className="truncate text-xs text-ink-faint">{specs}</p>}
          </div>
        </div>
      </td>
      <td className="px-3 py-3 text-ink-soft">{product.slug}</td>
      <td className="px-3 py-3 text-right font-medium tabular-nums">{formatCurrency(product.retailPriceCents)}</td>
      <td className="px-3 py-3 text-right tabular-nums text-ink-soft">
        {product.wholesalePriceCents ? formatCurrency(product.wholesalePriceCents) : "—"}
      </td>
      <td className="px-3 py-3">
        <StockBadge stockUnits={product.stockUnits} />
      </td>
      <td className="px-3 py-3">
        <ProductStatusPill isActive={product.isActive} />
      </td>
      <td className="py-3 pr-5 pl-3 text-right">
        <RestockLink productId={product.id} productName={product.name} />
      </td>
    </tr>
  );
}
