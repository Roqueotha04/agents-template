import "server-only";
import type { BetaMessage } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { getAnthropic } from "@/lib/agent/anthropic-client";
import type { Actor } from "@/lib/orders/actor";
import {
  ASSISTANT_BETAS,
  ASSISTANT_EFFORT,
  ASSISTANT_MAX_ITERATIONS,
  ASSISTANT_MAX_TOKENS,
  ASSISTANT_MODEL,
} from "./assistant-config";
import { ASSISTANT_SYSTEM_PROMPT } from "./assistant-system-prompt";
import { buildAssistantTools } from "./assistant-tools";
import type { AssistantTranscript } from "./assistant-transcript";

export type AssistantReply =
  | { ok: true; text: string; transcript: AssistantTranscript }
  | { ok: false; problem: string };

function extractReplyText(message: BetaMessage): string {
  return message.content
    .flatMap((block) => (block.type === "text" ? [block.text] : []))
    .join("\n")
    .trim();
}

export async function generateAssistantReply(
  transcript: AssistantTranscript,
  userMessage: string,
  actor: Actor,
): Promise<AssistantReply> {
  const runner = getAnthropic().beta.messages.toolRunner({
    model: ASSISTANT_MODEL,
    max_tokens: ASSISTANT_MAX_TOKENS,
    output_config: { effort: ASSISTANT_EFFORT },
    betas: ASSISTANT_BETAS,
    fallbacks: "default",
    cache_control: { type: "ephemeral" },
    system: [{ type: "text", text: ASSISTANT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    tools: buildAssistantTools(actor),
    messages: [...transcript, { role: "user", content: userMessage }],
    max_iterations: ASSISTANT_MAX_ITERATIONS,
    thread: false,
  });

  const finalMessage = await runner.runUntilDone();
  const text = extractReplyText(finalMessage);

  if (finalMessage.stop_reason === "refusal") return { ok: false, problem: "Claude no quiso responder ese pedido." };
  if (finalMessage.stop_reason === "tool_use") return { ok: false, problem: "El pedido llevó demasiados pasos; probá dividirlo." };
  if (!text) return { ok: false, problem: "Claude no generó una respuesta. Probá de nuevo." };

  return { ok: true, text, transcript: runner.params.messages };
}
