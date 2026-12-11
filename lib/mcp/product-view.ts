import type { Product } from "@/lib/db/schema";
import { centsToPesos } from "@/lib/format";
import { resolveStockLevel } from "@/lib/products/stock-level";

export function toProductView(product: Product) {
  return {
    id: product.id,
    nombre: product.name,
    slug: product.slug,
    descripcion: product.description,
    precio_minorista_pesos: centsToPesos(product.retailPriceCents),
    precio_mayorista_pesos:
      product.wholesalePriceCents === null ? null : centsToPesos(product.wholesalePriceCents),
    stock_unidades: product.stockUnits,
    nivel_stock: resolveStockLevel(product.stockUnits),
    activo: product.isActive,
    cafeina_mg: product.caffeineMg,
    volumen_ml: product.volumeMl,
  };
}
