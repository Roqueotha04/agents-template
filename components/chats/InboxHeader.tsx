import { Smartphone } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";

export function InboxHeader() {
  return (
    <PageHeader
      eyebrow="Atención"
      title="Inbox"
      description="Lo que entra por WhatsApp lo responde el bot. Tomá la conversación cuando haga falta una persona."
      actions={
        <>
          <LinkButton href="/agente/faq" variant="ghost">
            Preguntas frecuentes
          </LinkButton>
          <LinkButton href="/simulador" variant="secondary">
            <Smartphone aria-hidden />
            Probar en el simulador
          </LinkButton>
        </>
      }
    />
  );
}
