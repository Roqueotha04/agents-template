import "server-only";
import { countConversationsNeedingHuman } from "@/lib/conversations/conversation-queries";
import { countOrdersByStatus } from "@/lib/orders/order-queries";
import { countActiveProductsNeedingRestock } from "@/lib/products/product-queries";

export type OperationalTaskId =
  | "confirm-orders"
  | "prepare-orders"
  | "dispatch-orders"
  | "restock-products"
  | "answer-chats";

export interface OperationalTask {
  id: OperationalTaskId;
  title: string;
  description: string;
  href: string;
  count: number;
}

export async function listOperationalTasks(): Promise<OperationalTask[]> {
  const [countByStatus, productsNeedingRestock, chatsNeedingHuman] = await Promise.all([
    countOrdersByStatus(),
    countActiveProductsNeedingRestock(),
    countConversationsNeedingHuman(),
  ]);

  const tasks: OperationalTask[] = [
    {
      id: "confirm-orders",
      title: "Confirmar pedidos",
      description: "Pedidos pendientes que esperan confirmación.",
      href: "/pedidos?estado=pending",
      count: countByStatus.pending ?? 0,
    },
    {
      id: "prepare-orders",
      title: "Preparar pedidos",
      description: "Confirmados que todavía no se empezaron a armar.",
      href: "/pedidos?estado=confirmed",
      count: countByStatus.confirmed ?? 0,
    },
    {
      id: "dispatch-orders",
      title: "Despachar pedidos",
      description: "Preparados y listos para salir.",
      href: "/pedidos?estado=preparing",
      count: countByStatus.preparing ?? 0,
    },
    {
      id: "restock-products",
      title: "Reponer stock",
      description: "Productos activos con poco stock o sin stock.",
      href: "/productos",
      count: productsNeedingRestock,
    },
    {
      id: "answer-chats",
      title: "Responder chats",
      description: "Conversaciones que esperan a una persona.",
      href: "/chats",
      count: chatsNeedingHuman,
    },
  ];

  return tasks.filter((task) => task.count > 0);
}
