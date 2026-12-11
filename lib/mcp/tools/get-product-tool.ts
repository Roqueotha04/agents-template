import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { findProductById, listRecentStockAdjustments } from "@/lib/products/product-queries";
import { formatDateTime } from "@/lib/format";
import { toProductView } from "../product-view";
import { toolProblem, toolResult } from "../tool-results";
import { productIdInput } from "./tool-inputs";

const RECENT_ADJUSTMENTS_LIMIT = 10;

export function registerGetProductTool(server: McpServer) {
  server.registerTool(
    "ver_producto",
    {
      title: "Ver producto",
      description: "Muestra el detalle de un producto y sus últimos ajustes manuales de stock.",
      inputSchema: { producto_id: productIdInput },
      annotations: { readOnlyHint: true },
    },
    async ({ producto_id }) => {
      const product = await findProductById(producto_id);
      if (!product) return toolProblem("No existe un producto con ese id.");
      const adjustments = await listRecentStockAdjustments(producto_id, RECENT_ADJUSTMENTS_LIMIT);
      return toolResult({
        producto: toProductView(product),
        ultimos_ajustes_de_stock: adjustments.map((adjustment) => ({
          fecha: formatDateTime(adjustment.createdAt),
          unidades: adjustment.deltaUnits,
          stock_resultante: adjustment.resultingStockUnits,
          motivo: adjustment.reason,
          hecho_por: adjustment.actorName,
        })),
      });
    },
  );
}
