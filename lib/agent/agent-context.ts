import type { ConversationChannel } from "@/lib/db/schema";

export interface AgentContext {
  conversationId: string;
  channel: ConversationChannel;
  contactPhone: string;
  customerId: string | null;
}
