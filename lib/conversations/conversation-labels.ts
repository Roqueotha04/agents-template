import type { ConversationChannel, ConversationMode, MessageAuthor } from "@/lib/db/schema";

export const CONVERSATION_MODE_LABELS: Record<ConversationMode, string> = {
  bot: "Bot",
  human: "Tomada",
  closed: "Cerrada",
};

export const CONVERSATION_CHANNEL_LABELS: Record<ConversationChannel, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
};

export const MESSAGE_AUTHOR_LABELS: Record<MessageAuthor, string> = {
  customer: "Cliente",
  agent: "Bot",
  admin: "Equipo",
  system: "Sistema",
};
