import type { CallToolResult, ToolAnnotations } from "@modelcontextprotocol/sdk/types.js";
import type { CatalogToolAccess, CatalogToolOutcome } from "@/lib/catalog-tools/catalog-tool";

const ACCESS_ANNOTATIONS: Record<CatalogToolAccess, ToolAnnotations> = {
  read: { readOnlyHint: true },
  write: { readOnlyHint: false, destructiveHint: false },
};

export function toToolAnnotations(access: CatalogToolAccess): ToolAnnotations {
  return ACCESS_ANNOTATIONS[access];
}

export function toCallToolResult(outcome: CatalogToolOutcome): CallToolResult {
  if (!outcome.ok) return { content: [{ type: "text", text: outcome.problem }], isError: true };
  return { content: [{ type: "text", text: JSON.stringify(outcome.payload, null, 2) }] };
}
