import type {
  BetaMessage,
  BetaMessageParam,
  BetaStopReason,
} from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { getAnthropic } from "./anthropic-client";
import {
  AGENT_BETAS,
  AGENT_EFFORT,
  AGENT_MAX_ITERATIONS,
  AGENT_MAX_TOKENS,
  AGENT_MODEL,
} from "./agent-config";
import type { AgentContext } from "./agent-context";
import { AGENT_SYSTEM_PROMPT } from "./system-prompt";
import { buildAgentTools } from "./tools";

export interface AgentReply {
  text: string;
  stopReason: BetaStopReason | null;
  transcriptAppend: BetaMessageParam[];
}

function extractReplyText(message: BetaMessage): string {
  return message.content
    .flatMap((block) => (block.type === "text" ? [block.text] : []))
    .join("\n")
    .trim();
}

export async function generateAgentReply(
  context: AgentContext,
  transcript: readonly BetaMessageParam[],
  userTurn: BetaMessageParam,
): Promise<AgentReply> {
  const runner = getAnthropic().beta.messages.toolRunner({
    model: AGENT_MODEL,
    max_tokens: AGENT_MAX_TOKENS,
    output_config: { effort: AGENT_EFFORT },
    betas: AGENT_BETAS,
    fallbacks: "default",
    cache_control: { type: "ephemeral" },
    system: [{ type: "text", text: AGENT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    tools: buildAgentTools(context),
    messages: [...transcript, userTurn],
    max_iterations: AGENT_MAX_ITERATIONS,
    thread: false,
  });

  const finalMessage = await runner.runUntilDone();

  return {
    text: extractReplyText(finalMessage),
    stopReason: finalMessage.stop_reason,
    transcriptAppend: runner.params.messages.slice(transcript.length),
  };
}
