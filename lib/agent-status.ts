import "server-only";

export const AGENT_MODEL_LABEL = "Claude Sonnet 5.5";

export function isAgentConfigured(): boolean {
  return Boolean(process.env.CLAUDE_API_KEY);
}
