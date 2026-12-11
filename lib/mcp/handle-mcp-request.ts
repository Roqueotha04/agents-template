import "server-only";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { resolveMcpActor } from "./access-tokens";
import { createMcpServer } from "./mcp-server";

export async function handleMcpRequest(request: Request, accessToken: string): Promise<Response> {
  const actor = resolveMcpActor(accessToken);
  if (!actor) return new Response(null, { status: 404 });

  const server = createMcpServer(actor);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  return transport.handleRequest(request);
}
