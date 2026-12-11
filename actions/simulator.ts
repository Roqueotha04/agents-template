"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { runAgentTurn } from "@/lib/agent/run-agent-turn";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import {
  deleteConversationByContact,
  receiveCustomerMessage,
} from "@/lib/conversations/conversation-mutations";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { optionalText } from "@/lib/validation";

const simulatedPhoneSchema = z
  .string({ error: "Ingresá un teléfono" })
  .trim()
  .regex(/^\+?[\d\s()-]{8,20}$/, { error: "Usá el formato +54 9 223 555 1234" });

const simulatedMessageSchema = z.object({
  contactPhone: simulatedPhoneSchema,
  contactName: optionalText,
  body: z
    .string({ error: "Escribí un mensaje" })
    .trim()
    .min(1, { error: "Escribí un mensaje" })
    .max(1000, { error: "El mensaje puede tener hasta 1000 caracteres" }),
});

function revalidateSimulator() {
  revalidatePath("/simulador");
  revalidatePath("/chats");
  revalidatePath("/chats/[id]", "page");
}

export async function sendSimulatedMessageAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdminActor();
  const parsed = simulatedMessageSchema.safeParse({
    contactPhone: formData.get("contactPhone"),
    contactName: formData.get("contactName"),
    body: formData.get("body"),
  });
  if (!parsed.success) return toFieldErrors(parsed.error);

  const conversation = await receiveCustomerMessage({ channel: "whatsapp", ...parsed.data });
  if (conversation.mode === "bot") {
    after(() => runAgentTurn(conversation.id));
  }
  revalidateSimulator();
  return {};
}

export async function resetSimulatorConversationAction(formData: FormData) {
  await requireAdminActor();
  const contactPhone = simulatedPhoneSchema.parse(formData.get("contactPhone"));
  await deleteConversationByContact("whatsapp", contactPhone);
  revalidateSimulator();
}
