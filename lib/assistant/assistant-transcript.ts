import type { BetaMessageParam } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { z } from "zod";

const transcriptEntrySchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.union([z.string(), z.array(z.looseObject({ type: z.string() }))]),
});

const transcriptSchema = z.array(transcriptEntrySchema);

export type AssistantTranscript = BetaMessageParam[];

export function parseAssistantTranscript(value: unknown): AssistantTranscript | null {
  const parsed = transcriptSchema.safeParse(value);
  return parsed.success ? (parsed.data as AssistantTranscript) : null;
}
