import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomerContactCard } from "@/components/customers/CustomerContactCard";
import { OrderList } from "@/components/orders/OrderList";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { findCustomerById, listCustomerOrders } from "@/lib/customers/customer-queries";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Cliente" };

export default async function CustomerDetailPage({ params }: PageProps<"/clientes/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const [customer, orders] = await Promise.all([findCustomerById(id), listCustomerOrders(id)]);
  if (!customer) notFound();

  const orderSummaries = orders.map((order) => ({ ...order, customerName: customer.name }));

  return (
    <>
      <PageHeader
        eyebrow={CUSTOMER_SEGMENT_LABELS[customer.segment]}
        title={customer.name}
        actions={
          <>
            <LinkButton href={`/clientes/${customer.id}/editar`} variant="secondary">
              Editar datos
            </LinkButton>
            <LinkButton href={`/pedidos/nuevo?cliente=${customer.id}`}>Nuevo pedido</LinkButton>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <Panel title="Contacto">
          <CustomerContactCard customer={customer} />
          {(customer.address || customer.notes) && (
            <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-4 text-sm">
              {customer.address && (
                <div>
                  <dt className="text-xs text-ink-faint">Dirección</dt>
                  <dd>{customer.address}</dd>
                </div>
              )}
              {customer.notes && (
                <div>
                  <dt className="text-xs text-ink-faint">Notas</dt>
                  <dd className="whitespace-pre-line">{customer.notes}</dd>
                </div>
              )}
            </dl>
          )}
        </Panel>
        <section>
          {orders.length > 0 ? (
            <Panel title={`Pedidos (${orders.length})`} flush>
              <OrderList orders={orderSummaries} />
            </Panel>
          ) : (
            <EmptyState
              title="Sin pedidos todavía"
              description="Cuando le armes uno, vas a ver acá todo su historial."
              action={<LinkButton href={`/pedidos/nuevo?cliente=${customer.id}`}>Armar pedido</LinkButton>}
            />
          )}
        </section>
      </div>
    </>
  );
}
