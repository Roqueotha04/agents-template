import Link from "next/link";
import type { Product } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";
import { ProductStatusPill } from "./ProductStatusPill";
import { ProductThumbnail } from "./ProductThumbnail";
import { RestockLink } from "./RestockLink";
import { StockBadge } from "./StockBadge";

export function ProductMobileRow({ product }: { product: Product }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3.5">
      <ProductThumbnail imageUrl={product.imageUrl} name={product.name} size="sm" />
      <div className="min-w-0 flex-1">
        <Link href={`/productos/${product.id}`} className="block truncate font-medium text-ink">
          {product.name}
        </Link>
        <p className="truncate text-[0.8125rem] text-ink-faint">
          {product.slug} · <span className="tabular-nums">{formatCurrency(product.retailPriceCents)}</span>
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <StockBadge stockUnits={product.stockUnits} />
          {!product.isActive && <ProductStatusPill isActive={false} />}
        </div>
      </div>
      <RestockLink productId={product.id} productName={product.name} />
    </li>
  );
}
