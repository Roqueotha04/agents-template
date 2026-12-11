import { handleMcpRequest } from "@/lib/mcp/handle-mcp-request";

async function respondToMcpClient(request: Request, context: RouteContext<"/api/mcp/[token]">) {
  const { token } = await context.params;
  return handleMcpRequest(request, token);
}

export { respondToMcpClient as GET, respondToMcpClient as POST, respondToMcpClient as DELETE };
