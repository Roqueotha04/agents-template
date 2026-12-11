import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export function toolResult(payload: object): CallToolResult {
  return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
}

export function toolProblem(message: string): CallToolResult {
  return { content: [{ type: "text", text: message }], isError: true };
}
