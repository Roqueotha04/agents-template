"use server";

import { describeAgentFailure } from "@/lib/agent/agent-failure";
import { assistantActorFor, ASSISTANT_MESSAGE_MAX_LENGTH } from "@/lib/assistant/assistant-config";
import { parseAssistantTranscript } from "@/lib/assistant/assistant-transcript";
import { generateAssistantReply, type AssistantReply } from "@/lib/assistant/generate-assistant-reply";
import { requireAdmin } from "@/lib/auth/dal";

export async function askAssistant(transcript: unknown, message: string): Promise<AssistantReply> {
  const admin = await requireAdmin();
  const userMessage = message.trim();
  if (!userMessage || userMessage.length > ASSISTANT_MESSAGE_MAX_LENGTH) {
    return { ok: false, problem: `Escribí un mensaje de hasta ${ASSISTANT_MESSAGE_MAX_LENGTH} caracteres.` };
  }
  const previousTranscript = parseAssistantTranscript(transcript);
  if (!previousTranscript) return { ok: false, problem: "La conversación se desordenó. Empezá una nueva." };

  try {
    return await generateAssistantReply(previousTranscript, userMessage, assistantActorFor(admin.name));
  } catch (error) {
    return { ok: false, problem: describeAgentFailure(error) };
  }
}
