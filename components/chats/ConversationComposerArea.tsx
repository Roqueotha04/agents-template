import type { ConversationMode } from "@/lib/db/schema";
import { AdminComposer } from "./AdminComposer";
import { ComposerLockedHint } from "./ComposerLockedHint";

interface ConversationComposerAreaProps {
  conversationId: string;
  mode: ConversationMode;
}

export function ConversationComposerArea({ conversationId, mode }: ConversationComposerAreaProps) {
  return (
    <div className="border-t border-line px-4 py-3.5 sm:px-5">
      {mode === "human" ? <AdminComposer conversationId={conversationId} /> : <ComposerLockedHint mode={mode} />}
    </div>
  );
}
