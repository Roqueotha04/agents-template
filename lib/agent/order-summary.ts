import { formatCurrency, formatDateTime, formatOrderCode } from "@/lib/format";
import { ORDER_STATUS_LABELS, ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import { canEditItems } from "@/lib/orders/status";
import type { OrderWithItems } from "./agent-queries";

export function describeOrderForAgent(order: OrderWithItems) {
  return {
    numero: order.number,
    codigo: formatOrderCode(order.number),
    fecha: formatDateTime(order.createdAt),
    estado: ORDER_STATUS_LABELS[order.status],
    tipo_de_precio: ORDER_TYPE_LABELS[order.type],
    se_puede_modificar: canEditItems(order.status),
    productos: order.items.map((item) => ({
      producto: item.productName,
      cantidad: item.quantity,
      precio_unitario: formatCurrency(item.unitPriceCents),
      subtotal: formatCurrency(item.quantity * item.unitPriceCents),
    })),
    total: formatCurrency(order.totalCents),
    direccion_entrega: order.deliveryAddress,
  };
}
