import { Notice } from "@/components/ui/Notice";
import type { Conversation } from "@/lib/db/schema";

type NoticeConversation = Pick<Conversation, "mode" | "needsHuman" | "handoffReason">;

function describeStatus(conversation: NoticeConversation): string | null {
  if (conversation.mode === "human") return "El bot está pausado: la conversación la tomó una persona desde el inbox.";
  if (conversation.mode === "closed") return "La conversación está cerrada. Si escribís de nuevo, la retoma el bot.";
  if (conversation.needsHuman) return `El bot sigue respondiendo y avisó al equipo: ${conversation.handoffReason ?? "pidió ayuda"}.`;
  return null;
}

export function ConversationStatusNotice({ conversation }: { conversation: NoticeConversation }) {
  const status = describeStatus(conversation);
  if (!status) return null;
  return <Notice>{status}</Notice>;
}
