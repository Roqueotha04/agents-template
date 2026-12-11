import { Plus } from "lucide-react";
import { AttentionSummary } from "@/components/dashboard/AttentionSummary";
import { MonthSummary } from "@/components/dashboard/MonthSummary";
import { PipelineOverview } from "@/components/dashboard/PipelineOverview";
import { OrderList } from "@/components/orders/OrderList";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { requireAdmin } from "@/lib/auth/dal";
import { countConversationsNeedingHuman } from "@/lib/conversations/conversation-queries";
import { formatLongDate } from "@/lib/format";
import { getDashboardSummary } from "@/lib/orders/order-queries";

export default async function DashboardPage() {
  const [admin, summary, chatsNeedingHuman] = await Promise.all([
    requireAdmin(),
    getDashboardSummary(),
    countConversationsNeedingHuman(),
  ]);
  const firstName = admin.name.split(" ")[0];

  return (
    <>
      <PageHeader
        eyebrow={`Hola, ${firstName} · ${formatLongDate(new Date())}`}
        title="Resumen"
        actions={
          <LinkButton href="/pedidos/nuevo">
            <Plus aria-hidden />
            Nuevo pedido
          </LinkButton>
        }
      />
      <div className="flex flex-col gap-5">
        <PipelineOverview countByStatus={summary.countByStatus} />
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          {summary.recentOrders.length > 0 ? (
            <Panel title="Últimos pedidos" action={<TextLink href="/pedidos">Ver todos</TextLink>} flush>
              <OrderList orders={summary.recentOrders} />
            </Panel>
          ) : (
            <EmptyState
              title="Todavía no hay pedidos"
              description="Cuando cargues el primero, lo vas a ver acá con su estado."
              action={<LinkButton href="/pedidos/nuevo">Cargar el primer pedido</LinkButton>}
            />
          )}
          <div className="flex flex-col gap-5">
            <MonthSummary orderCount={summary.monthOrderCount} revenueCents={summary.monthRevenueCents} />
            <AttentionSummary chatsNeedingHuman={chatsNeedingHuman} />
          </div>
        </div>
      </div>
    </>
  );
}
