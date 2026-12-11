import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { CATALOG_TOOLS } from "@/lib/catalog-tools";
import type { CatalogTool, CatalogToolOutcome } from "@/lib/catalog-tools/catalog-tool";
import type { Actor } from "@/lib/orders/actor";

function serializeOutcome(outcome: CatalogToolOutcome): string {
  return JSON.stringify(outcome.ok ? outcome.payload : { error: outcome.problem });
}

function toClaudeTool(tool: CatalogTool, actor: Actor) {
  return betaZodTool({
    name: tool.name,
    description: tool.description,
    inputSchema: z.object(tool.inputShape),
    run: async (input) => serializeOutcome(await tool.run(input, actor)),
  });
}

export function buildAssistantTools(actor: Actor) {
  return CATALOG_TOOLS.map((tool) => toClaudeTool(tool, actor));
}
