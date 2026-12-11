import "server-only";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BRAND_NAME } from "@/lib/brand";
import type { Actor } from "@/lib/orders/actor";
import { registerAdjustStockTool } from "./tools/adjust-stock-tool";
import { registerCreateProductTool } from "./tools/create-product-tool";
import { registerGetProductTool } from "./tools/get-product-tool";
import { registerListProductsTool } from "./tools/list-products-tool";
import { registerUpdateProductTool } from "./tools/update-product-tool";

const SERVER_INSTRUCTIONS = `Sistema de gestión de ${BRAND_NAME}: catálogo de productos y stock.
Los precios se manejan en pesos argentinos. Antes de modificar un producto, buscalo con listar_productos para obtener su id.
Antes de ajustar stock o cambiar precios, confirmá con la persona el producto y los valores exactos.`;

export function createMcpServer(actor: Actor) {
  const server = new McpServer(
    { name: "estudio-ve-gestion", version: "1.0.0" },
    { instructions: SERVER_INSTRUCTIONS },
  );
  registerListProductsTool(server);
  registerGetProductTool(server);
  registerAdjustStockTool(server, actor);
  registerUpdateProductTool(server);
  registerCreateProductTool(server);
  return server;
}
