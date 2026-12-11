import { adjustStockTool } from "./adjust-stock-tool";
import type { CatalogTool } from "./catalog-tool";
import { createProductTool } from "./create-product-tool";
import { getProductTool } from "./get-product-tool";
import { listProductsTool } from "./list-products-tool";
import { updateProductTool } from "./update-product-tool";

export const CATALOG_TOOLS: readonly CatalogTool[] = [
  listProductsTool,
  getProductTool,
  adjustStockTool,
  updateProductTool,
  createProductTool,
];

export const CATALOG_TOOLS_GUIDANCE = `Los precios se manejan en pesos argentinos. Antes de modificar un producto, buscalo con listar_productos para obtener su id.
Antes de ajustar stock o cambiar precios, confirmá con la persona el producto y los valores exactos.`;
