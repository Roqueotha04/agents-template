import {
  closeConversationAction,
  returnConversationToBotAction,
  takeOverConversationAction,
} from "@/actions/conversations";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { ConversationMode } from "@/lib/db/schema";

interface ConversationActionsProps {
  conversationId: string;
  mode: ConversationMode;
}

export function ConversationActions({ conversationId, mode }: ConversationActionsProps) {
  if (mode === "bot") {
    return (
      <form action={takeOverConversationAction.bind(null, conversationId)}>
        <SubmitButton pendingLabel="Tomando…">Tomar conversación</SubmitButton>
      </form>
    );
  }

  if (mode === "closed") {
    return (
      <form action={returnConversationToBotAction.bind(null, conversationId)}>
        <SubmitButton variant="secondary" pendingLabel="Reabriendo…">
          Reabrir con el bot
        </SubmitButton>
      </form>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <form action={returnConversationToBotAction.bind(null, conversationId)}>
        <SubmitButton variant="secondary" pendingLabel="Devolviendo…">
          Devolver al bot
        </SubmitButton>
      </form>
      <form action={closeConversationAction.bind(null, conversationId)}>
        <SubmitButton variant="ghost" pendingLabel="Cerrando…">
          Cerrar
        </SubmitButton>
      </form>
    </div>
  );
}
