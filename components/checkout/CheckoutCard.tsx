import type { findCheckoutByToken } from "@/lib/checkout/checkout-queries";
import { ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import { CheckoutFrame } from "./CheckoutFrame";
import { CheckoutItemsTable } from "./CheckoutItemsTable";
import { CheckoutStateMessage } from "./CheckoutStateMessage";
import { ConfirmCheckoutForm } from "./ConfirmCheckoutForm";

type CheckoutDetails = NonNullable<Awaited<ReturnType<typeof findCheckoutByToken>>>;

interface CheckoutCardProps {
  token: string;
  checkout: CheckoutDetails;
}

export function CheckoutCard({ token, checkout }: CheckoutCardProps) {
  const { order, items, state, customerName } = checkout;

  return (
    <CheckoutFrame>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Hola {customerName} 👋</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {state === "ready" ? `Revisá tu pedido #${order.number} y confirmalo.` : `Tu pedido #${order.number}`}
        </p>
      </div>
      <CheckoutItemsTable items={items} totalCents={order.totalCents} />
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        <dt className="text-ink-faint">Tipo</dt>
        <dd className="text-ink">{ORDER_TYPE_LABELS[order.type]}</dd>
        <dt className="text-ink-faint">Entrega</dt>
        <dd className="text-ink">{order.deliveryAddress ?? "A coordinar con el equipo"}</dd>
      </dl>
      {state === "ready" ? (
        <ConfirmCheckoutForm token={token} />
      ) : (
        <CheckoutStateMessage state={state} orderNumber={order.number} />
      )}
    </CheckoutFrame>
  );
}
