import { Panel } from "@/components/ui/Panel";

interface AgentStatusPanelProps {
  isConfigured: boolean;
  modelLabel: string;
}

export function AgentStatusPanel({ isConfigured, modelLabel }: AgentStatusPanelProps) {
  return (
    <Panel
      title="Estado del agente"
      action={
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isConfigured ? "bg-leaf/10 text-leaf" : "bg-coral/10 text-coral-deep"
          }`}
        >
          <span aria-hidden className={`size-1.5 rounded-full ${isConfigured ? "bg-leaf" : "bg-coral"}`} />
          {isConfigured ? "En línea" : "Sin configurar"}
        </span>
      }
    >
      {isConfigured ? (
        <p className="text-sm text-ink-soft">
          Conectado a <span className="font-medium text-ink">{modelLabel}</span>. Responde con las preguntas
          frecuentes, el stock y los pedidos reales.
        </p>
      ) : (
        <p className="text-sm text-coral-deep">
          Falta la variable <code className="font-mono">CLAUDE_API_KEY</code> en el entorno: sin ella el bot no puede
          responder.
        </p>
      )}
    </Panel>
  );
}
