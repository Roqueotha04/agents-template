import { formatDateTime } from "@/lib/format";
import { findProductById, listRecentStockAdjustments } from "@/lib/products/product-queries";
import { defineCatalogTool, failed, succeeded } from "./catalog-tool";
import { toProductView } from "./product-view";
import { productIdInput } from "./tool-inputs";

const RECENT_ADJUSTMENTS_LIMIT = 10;

export const getProductTool = defineCatalogTool({
  name: "ver_producto",
  title: "Ver producto",
  description: "Muestra el detalle de un producto y sus últimos ajustes manuales de stock.",
  access: "read",
  inputShape: { producto_id: productIdInput },
  async run({ producto_id }) {
    const product = await findProductById(producto_id);
    if (!product) return failed("No existe un producto con ese id.");
    const adjustments = await listRecentStockAdjustments(producto_id, RECENT_ADJUSTMENTS_LIMIT);
    return succeeded({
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
});
