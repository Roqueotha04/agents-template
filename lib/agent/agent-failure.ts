import Anthropic from "@anthropic-ai/sdk";

export function describeAgentFailure(error: unknown): string {
  if (error instanceof Anthropic.RateLimitError) return "El agente superó el límite de uso de Claude";
  if (error instanceof Anthropic.AuthenticationError) return "La API key de Claude es inválida";
  if (error instanceof Anthropic.APIConnectionError) return "El agente no pudo conectarse con Claude";
  if (error instanceof Anthropic.APIError) return `Claude respondió con un error ${error.status ?? "desconocido"}`;
  return "El agente falló al procesar el mensaje";
}

export function describeUnusableReply(stopReason: string | null): string {
  if (stopReason === "refusal") return "El agente no quiso responder este mensaje";
  if (stopReason === "tool_use") return "El agente no llegó a una respuesta a tiempo";
  return "El agente no generó una respuesta";
}
