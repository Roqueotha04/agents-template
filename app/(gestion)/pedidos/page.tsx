import type { Metadata } from "next";
import { OrderList } from "@/components/orders/OrderList";
import { OrderSearchForm } from "@/components/orders/OrderSearchForm";
import { StatusFilterChips } from "@/components/orders/StatusFilterChips";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { parseOrderFilters } from "@/lib/orders/order-filters";
import { listOrders } from "@/lib/orders/order-queries";

export const metadata: Metadata = { title: "Pedidos" };

export default async function OrdersPage({ searchParams }: PageProps<"/pedidos">) {
  const filters = parseOrderFilters(await searchParams);
  const orders = await listOrders(filters);
  const hasFilters = Boolean(filters.status || filters.type || filters.search);

  return (
    <>
      <PageHeader
        eyebrow="Operación"
        title="Pedidos"
        description="Minoristas, mayoristas y de distribución. Entrá a cada uno para moverlo de estado."
        actions={<LinkButton href="/pedidos/nuevo">Nuevo pedido</LinkButton>}
      />
      <div className="mb-5 flex flex-col gap-4">
        <StatusFilterChips filters={filters} />
        <OrderSearchForm filters={filters} />
      </div>
      {orders.length > 0 ? (
        <Panel flush>
          <OrderList orders={orders} />
        </Panel>
      ) : (
        <EmptyState
          title={hasFilters ? "No hay pedidos con esos filtros" : "Todavía no hay pedidos"}
          description={
            hasFilters
              ? "Probá con otro estado o borrá la búsqueda."
              : "Cargá el primero y seguí su recorrido desde acá."
          }
          action={
            hasFilters ? (
              <LinkButton href="/pedidos" variant="secondary">
                Ver todos los pedidos
              </LinkButton>
            ) : (
              <LinkButton href="/pedidos/nuevo">Nuevo pedido</LinkButton>
            )
          }
        />
      )}
    </>
  );
}
