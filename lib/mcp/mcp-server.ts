import "server-only";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BRAND_NAME } from "@/lib/brand";
import { CATALOG_TOOLS, CATALOG_TOOLS_GUIDANCE } from "@/lib/catalog-tools";
import type { CatalogTool } from "@/lib/catalog-tools/catalog-tool";
import type { Actor } from "@/lib/orders/actor";
import { toCallToolResult, toToolAnnotations } from "./tool-results";

const SERVER_INSTRUCTIONS = `Sistema de gestión de ${BRAND_NAME}: catálogo de productos y stock.
${CATALOG_TOOLS_GUIDANCE}`;

function registerCatalogTool(server: McpServer, tool: CatalogTool, actor: Actor) {
  server.registerTool(
    tool.name,
    {
      title: tool.title,
      description: tool.description,
      inputSchema: tool.inputShape,
      annotations: toToolAnnotations(tool.access),
    },
    async (input) => toCallToolResult(await tool.run(input, actor)),
  );
}

export function createMcpServer(actor: Actor) {
  const server = new McpServer(
    { name: "estudio-ve-gestion", version: "1.0.0" },
    { instructions: SERVER_INSTRUCTIONS },
  );
  for (const tool of CATALOG_TOOLS) registerCatalogTool(server, tool, actor);
  return server;
}
