import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { BRAND_NAME } from "@/lib/brand";
import { formatCurrency } from "@/lib/format";
import { LOW_STOCK_THRESHOLD } from "../agent-config";
import { listActiveCatalog, type CatalogProduct } from "../agent-queries";
import { toolResult } from "./tool-result";

function describeAvailability(stockUnits: number): string {
  if (stockUnits <= 0) return "sin stock";
  if (stockUnits < LOW_STOCK_THRESHOLD) return "pocas unidades";
  return "hay stock";
}

function describeCatalogProduct(product: CatalogProduct) {
  return {
    nombre: product.name,
    slug: product.slug,
    descripcion: product.description,
    cafeina_mg: product.caffeineMg,
    ml: product.volumeMl,
    precio_minorista: formatCurrency(product.retailPriceCents),
    precio_mayorista: formatCurrency(product.wholesalePriceCents ?? product.retailPriceCents),
    disponibilidad: describeAvailability(product.stockUnits),
  };
}

export function buildViewCatalogTool() {
  return betaZodTool({
    name: "ver_catalogo",
    description: `Devuelve los productos activos de ${BRAND_NAME} con precio por unidad minorista y mayorista y su disponibilidad. Usala para responder sobre productos y precios y para saber el slug de cada producto.`,
    inputSchema: z.object({}),
    strict: true,
    run: async () => {
      const catalog = await listActiveCatalog();
      return toolResult({ productos: catalog.map(describeCatalogProduct) });
    },
  });
}
