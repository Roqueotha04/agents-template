import type {
  CustomerSegment,
  OrderChannel,
  OrderStatus,
  OrderType,
} from "@/lib/db/schema";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  preparing: "En preparación",
  in_transit: "En camino",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export const ORDER_STATUS_ACTION_LABELS: Record<OrderStatus, string> = {
  pending: "Volver a pendiente",
  confirmed: "Confirmar pedido",
  preparing: "Empezar a preparar",
  in_transit: "Despachar",
  delivered: "Marcar entregado",
  cancelled: "Cancelar pedido",
};

export const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  retail: "Minorista",
  wholesale: "Mayorista",
  distribution: "Distribución",
};

export const ORDER_CHANNEL_LABELS: Record<OrderChannel, string> = {
  admin_panel: "Panel",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  web: "Web",
  phone: "Teléfono",
};

export const CUSTOMER_SEGMENT_LABELS: Record<CustomerSegment, string> = {
  retail: "Minorista",
  wholesale: "Mayorista",
  distributor: "Distribuidor",
};
