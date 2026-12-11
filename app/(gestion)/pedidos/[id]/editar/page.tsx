import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { OrderItemsForm } from "@/components/orders/OrderItemsForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { formatOrderCode } from "@/lib/format";
import { findOrderDetail } from "@/lib/orders/order-queries";
import { canEditItems } from "@/lib/orders/status";
import { listActiveProducts } from "@/lib/products/product-queries";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Modificar pedido" };

export default async function EditOrderItemsPage({ params }: PageProps<"/pedidos/[id]/editar">) {
  const { id } = await params;
  const [detail, products] = await Promise.all([
    isUuid(id) ? findOrderDetail(id) : null,
    listActiveProducts(),
  ]);
  if (!detail) notFound();
  if (!canEditItems(detail.order.status)) redirect(`/pedidos/${id}`);

  const currentLines = detail.items.map((item) => ({ productId: item.productId, quantity: item.quantity }));

  return (
    <>
      <PageHeader
        eyebrow={`Pedido ${formatOrderCode(detail.order.number)}`}
        title="Modificar productos"
        description="Los precios se recalculan con el catálogo actual. El cambio queda en el historial."
      />
      <Panel>
        <OrderItemsForm
          orderId={detail.order.id}
          orderType={detail.order.type}
          products={products}
          currentLines={currentLines}
        />
      </Panel>
    </>
  );
}
