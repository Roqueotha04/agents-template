"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { runAgentTurn } from "@/lib/agent/run-agent-turn";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import { isCustomerAwaitingAgentReply } from "@/lib/conversations/agent-inputs";
import {
  appendAdminMessage,
  closeConversation,
  markConversationRead,
  returnConversationToBot,
  takeOverConversation,
} from "@/lib/conversations/conversation-mutations";
import type { FormState } from "@/lib/form-state";

const conversationIdSchema = z.uuid();

const adminMessageSchema = z
  .string({ error: "Escribí un mensaje" })
  .trim()
  .min(1, { error: "Escribí un mensaje" })
  .max(2000, { error: "El mensaje puede tener hasta 2000 caracteres" });

function revalidateConversation(conversationId: string) {
  revalidatePath("/chats");
  revalidatePath(`/chats/${conversationId}`);
  revalidatePath("/simulador");
}

export async function takeOverConversationAction(conversationId: string) {
  await requireAdminActor();
  const validConversationId = conversationIdSchema.parse(conversationId);
  await takeOverConversation(validConversationId);
  await markConversationRead(validConversationId);
  revalidateConversation(validConversationId);
}

export async function returnConversationToBotAction(conversationId: string) {
  await requireAdminActor();
  const validConversationId = conversationIdSchema.parse(conversationId);
  await returnConversationToBot(validConversationId);
  if (await isCustomerAwaitingAgentReply(validConversationId)) {
    after(() => runAgentTurn(validConversationId));
  }
  revalidateConversation(validConversationId);
}

export async function closeConversationAction(conversationId: string) {
  await requireAdminActor();
  const validConversationId = conversationIdSchema.parse(conversationId);
  await closeConversation(validConversationId);
  revalidateConversation(validConversationId);
}

export async function markConversationReadAction(conversationId: string) {
  await requireAdminActor();
  const validConversationId = conversationIdSchema.parse(conversationId);
  await markConversationRead(validConversationId);
  revalidateConversation(validConversationId);
}

export async function sendAdminMessageAction(
  conversationId: string,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdminActor();
  const validConversationId = conversationIdSchema.parse(conversationId);
  const parsed = adminMessageSchema.safeParse(formData.get("body"));
  if (!parsed.success) return { fieldErrors: { body: z.flattenError(parsed.error).formErrors } };

  await takeOverConversation(validConversationId);
  await appendAdminMessage(validConversationId, parsed.data);
  await markConversationRead(validConversationId);
  revalidateConversation(validConversationId);
  return {};
}
