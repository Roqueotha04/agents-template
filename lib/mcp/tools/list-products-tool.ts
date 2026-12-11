import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { Product } from "@/lib/db/schema";
import { listProducts } from "@/lib/products/product-queries";
import { resolveStockLevel } from "@/lib/products/stock-level";
import { toProductView } from "../product-view";
import { toolResult } from "../tool-results";

interface ProductListFilters {
  solo_activos: boolean;
  solo_stock_bajo: boolean;
  busqueda?: string;
}

function matchesFilters(product: Product, filters: ProductListFilters): boolean {
  if (filters.solo_activos && !product.isActive) return false;
  if (filters.solo_stock_bajo && resolveStockLevel(product.stockUnits) === "available") return false;
  if (!filters.busqueda) return true;
  return product.name.toLowerCase().includes(filters.busqueda.toLowerCase());
}

export function registerListProductsTool(server: McpServer) {
  server.registerTool(
    "listar_productos",
    {
      title: "Listar productos",
      description:
        "Lista el catálogo con precios en pesos y stock. nivel_stock es out (sin stock), low (bajo) o available.",
      inputSchema: {
        solo_activos: z.boolean().default(false).describe("Solo productos activos a la venta"),
        solo_stock_bajo: z.boolean().default(false).describe("Solo productos sin stock o con stock bajo"),
        busqueda: z.string().trim().min(1).optional().describe("Parte del nombre del producto"),
      },
      annotations: { readOnlyHint: true },
    },
    async (filters) => {
      const products = await listProducts();
      const matchingProducts = products.filter((product) => matchesFilters(product, filters));
      return toolResult({ productos: matchingProducts.map(toProductView) });
    },
  );
}
