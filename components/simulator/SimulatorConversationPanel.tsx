import { ModeBadge } from "@/components/chats/ModeBadge";
import { LinkButton } from "@/components/ui/LinkButton";
import { Panel } from "@/components/ui/Panel";
import type { Conversation } from "@/lib/db/schema";
import { ConversationStatusNotice } from "./ConversationStatusNotice";
import { ResetSimulatorButton } from "./ResetSimulatorButton";

export function SimulatorConversationPanel({ conversation }: { conversation: Conversation | null }) {
  return (
    <Panel title="Esta conversación" action={conversation && <ModeBadge mode={conversation.mode} />}>
      {conversation ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-ink-soft">
            Aparece en el inbox como cualquier chat real. Si la tomás desde ahí, tus respuestas llegan acá.
          </p>
          <ConversationStatusNotice conversation={conversation} />
          <div className="flex flex-wrap gap-3">
            <LinkButton href={`/chats/${conversation.id}`} variant="secondary">
              Ver en el inbox
            </LinkButton>
            <ResetSimulatorButton contactPhone={conversation.contactPhone} />
          </div>
        </div>
      ) : (
        <p className="text-sm text-ink-soft">Todavía no escribiste nada con este número.</p>
      )}
    </Panel>
  );
}
