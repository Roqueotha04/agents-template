import type { Metadata } from "next";
import { isVisibleToCustomer, PhoneSimulator } from "@/components/simulator/PhoneSimulator";
import { isAgentReplying } from "@/lib/conversations/agent-activity";
import { resolveSimulatorContact } from "@/components/simulator/simulator-contact";
import { SimulatorContactForm } from "@/components/simulator/SimulatorContactForm";
import { SimulatorConversationPanel } from "@/components/simulator/SimulatorConversationPanel";
import { AutoRefresh } from "@/components/ui/AutoRefresh";
import { LinkButton } from "@/components/ui/LinkButton";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { findConversationByContact } from "@/lib/conversations/conversation-queries";

export const maxDuration = 300;

export const metadata: Metadata = { title: "Simulador" };

const SIMULATOR_REFRESH_INTERVAL_MS = 2000;

export default async function SimulatorPage({ searchParams }: PageProps<"/simulador">) {
  const contact = resolveSimulatorContact(await searchParams);
  const thread = await findConversationByContact("whatsapp", contact.phone);
  const lastVisibleMessage = thread?.messages.filter(isVisibleToCustomer).at(-1);
  const isBotTyping = thread ? isAgentReplying(thread.conversation, lastVisibleMessage) : false;

  return (
    <>
      <AutoRefresh intervalMs={SIMULATOR_REFRESH_INTERVAL_MS} />
      <PageHeader
        eyebrow="Atención"
        title="Simulador"
        description="Escribí como si fueras un cliente. El bot contesta con el stock, los precios y los pedidos reales."
        actions={
          <LinkButton href="/chats" variant="secondary">
            Ir al inbox
          </LinkButton>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start">
        <PhoneSimulator
          contact={contact}
          messages={thread?.messages ?? []}
          isBotTyping={isBotTyping}
        />
        <div className="flex flex-col gap-5">
          <SimulatorConversationPanel conversation={thread?.conversation ?? null} />
          <Panel title="Contacto de prueba">
            <SimulatorContactForm contact={contact} />
          </Panel>
          <Notice tone="warning">
            Lo que haga el bot acá es real: si arma un pedido, aparece en Pedidos como pendiente, y al confirmarlo
            con el link se descuenta el stock. Cancelalo desde ahí cuando termines de probar.
          </Notice>
        </div>
      </div>
    </>
  );
}
