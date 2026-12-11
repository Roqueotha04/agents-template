import type { BetaMessageParam, BetaTextBlockParam } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import type { Customer, MessageAuthor } from "@/lib/db/schema";
import { BRAND_NAME } from "@/lib/brand";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";
import { ARGENTINA_TIME_ZONE } from "./agent-config";

export interface PendingAgentMessage {
  author: MessageAuthor;
  body: string;
}

const argentinaDateTimeFormatter = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: ARGENTINA_TIME_ZONE,
});

const TEAM_MESSAGE_PREFIX = `[El equipo de ${BRAND_NAME} le escribió al cliente]:`;

function describeLinkedCustomer(customer: Customer | null): string {
  if (!customer) return "Cliente vinculado: ninguno todavía";
  const dniStatus = customer.dni ? "DNI registrado" : "sin DNI registrado";
  return `Cliente vinculado: ${customer.name} · ${CUSTOMER_SEGMENT_LABELS[customer.segment]} · ${dniStatus}`;
}

function buildContextBlock(contactPhone: string, customer: Customer | null): BetaTextBlockParam {
  const lines = [
    "[Contexto interno]",
    `Fecha y hora en Argentina: ${argentinaDateTimeFormatter.format(new Date())}`,
    `Teléfono del contacto: ${contactPhone}`,
    describeLinkedCustomer(customer),
  ];
  return { type: "text", text: lines.join("\n") };
}

function toMessageBlock(message: PendingAgentMessage): BetaTextBlockParam {
  const text = message.author === "admin" ? `${TEAM_MESSAGE_PREFIX} ${message.body}` : message.body;
  return { type: "text", text };
}

export function buildUserTurn(
  pendingMessages: readonly PendingAgentMessage[],
  contactPhone: string,
  customer: Customer | null,
): BetaMessageParam {
  return {
    role: "user",
    content: [buildContextBlock(contactPhone, customer), ...pendingMessages.map(toMessageBlock)],
  };
}
