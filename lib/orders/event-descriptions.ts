import type { ActorType, OrderEvent } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "./labels";

const ACTOR_TYPE_LABELS: Record<ActorType, string> = {
  admin: "",
  chatbot: "Chatbot",
  system: "Sistema",
  assistant: "Claude",
};

export function describeOrderEvent(event: OrderEvent): string {
  switch (event.kind) {
    case "created":
      return "Pedido creado";
    case "status_changed":
      return event.fromStatus && event.toStatus
        ? `${ORDER_STATUS_LABELS[event.fromStatus]} → ${ORDER_STATUS_LABELS[event.toStatus]}`
        : "Cambio de estado";
    case "items_updated":
      return "Se modificaron los productos";
    case "note_added":
      return "Nota";
  }
}

export function describeEventActor(event: OrderEvent): string {
  const actorTypeLabel = ACTOR_TYPE_LABELS[event.actorType];
  return actorTypeLabel ? `${actorTypeLabel} · ${event.actorName}` : event.actorName;
}
