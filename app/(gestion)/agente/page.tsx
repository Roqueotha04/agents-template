import { BookOpenText, Inbox, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import { AgentSectionCard } from "@/components/agent/AgentSectionCard";
import { AgentStatusPanel } from "@/components/agent/AgentStatusPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { AGENT_MODEL_LABEL, isAgentConfigured } from "@/lib/agent-status";

export const metadata: Metadata = { title: "Bot de ventas" };

export default function AgentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Agente IA"
        title="Bot de ventas"
        description="Responde consultas por WhatsApp, revisa stock y levanta pedidos con link de confirmación."
      />
      <div className="grid gap-5">
        <AgentStatusPanel isConfigured={isAgentConfigured()} modelLabel={AGENT_MODEL_LABEL} />
        <div className="grid gap-4 sm:grid-cols-3">
          <AgentSectionCard
            href="/agente/faq"
            icon={BookOpenText}
            title="Preguntas frecuentes"
            description="Las respuestas que el bot usa para contestar. Editalas cuando quieras."
          />
          <AgentSectionCard
            href="/chats"
            icon={Inbox}
            title="Inbox"
            workspaceLabel="Atención"
            description="Seguí las conversaciones, tomalas y respondé a mano."
          />
          <AgentSectionCard
            href="/simulador"
            icon={Smartphone}
            title="Simulador"
            workspaceLabel="Atención"
            description="Escribile al bot como si fueras un cliente de WhatsApp."
          />
        </div>
      </div>
    </>
  );
}
