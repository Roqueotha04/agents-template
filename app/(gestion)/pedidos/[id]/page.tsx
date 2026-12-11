import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomerContactCard } from "@/components/customers/CustomerContactCard";
import { OrderItemsTable } from "@/components/orders/OrderItemsTable";
import { OrderNoteForm } from "@/components/orders/OrderNoteForm";
import { OrderStatusActions } from "@/components/orders/OrderStatusActions";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { StatusBadge } from "@/components/orders/StatusBadge";
import { StatusTrack } from "@/components/orders/StatusTrack";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { formatDateTime, formatOrderCode } from "@/lib/format";
import { ORDER_CHANNEL_LABELS, ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import { findOrderDetail } from "@/lib/orders/order-queries";
import { canEditItems, getNextStatuses } from "@/lib/orders/status";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Pedido" };

export default async function OrderDetailPage({ params }: PageProps<"/pedidos/[id]">) {
  const { id } = await params;
  const detail = isUuid(id) ? await findOrderDetail(id) : null;
  if (!detail) notFound();

  const { order, customer, items, events } = detail;
  const nextStatuses = getNextStatuses(order.status);

  return (
    <>
      <PageHeader
        eyebrow={`${ORDER_TYPE_LABELS[order.type]} · ${ORDER_CHANNEL_LABELS[order.channel]}`}
        title={`Pedido ${formatOrderCode(order.number)}`}
        description={`Creado el ${formatDateTime(order.createdAt)}`}
        actions={<StatusBadge status={order.status} />}
      />

      <div className="flex flex-col gap-6">
        <StatusTrack status={order.status} />

        {nextStatuses.length > 0 && (
          <Panel title="Siguiente paso">
            <OrderStatusActions orderId={order.id} nextStatuses={nextStatuses} />
          </Panel>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <Panel
            title="Productos"
            action={
              canEditItems(order.status) && (
                <LinkButton href={`/pedidos/${order.id}/editar`} variant="ghost" className="h-9 px-3">
                  Modificar
                </LinkButton>
              )
            }
          >
            <OrderItemsTable items={items} totalCents={order.totalCents} />
          </Panel>

          <Panel title="Cliente">
            <CustomerContactCard customer={customer} />
            {(order.deliveryAddress || order.notes) && (
              <dl className="mt-5 flex flex-col gap-3 border-t border-line pt-4 text-sm">
                {order.deliveryAddress && (
                  <div>
                    <dt className="text-xs text-ink-faint">Entrega</dt>
                    <dd className="text-ink">{order.deliveryAddress}</dd>
                  </div>
                )}
                {order.notes && (
                  <div>
                    <dt className="text-xs text-ink-faint">Notas</dt>
                    <dd className="whitespace-pre-line text-ink">{order.notes}</dd>
                  </div>
                )}
              </dl>
            )}
          </Panel>
        </div>

        <Panel title="Historial">
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
            <OrderTimeline events={events} />
            <OrderNoteForm orderId={order.id} />
          </div>
        </Panel>
      </div>
    </>
  );
}
