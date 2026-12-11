import type { CheckoutState } from "@/lib/checkout/checkout-state";

type ClosedCheckoutState = Exclude<CheckoutState, "ready">;

interface CheckoutStateMessageProps {
  state: ClosedCheckoutState;
  orderNumber: number;
}

const stateToneClasses: Record<ClosedCheckoutState, string> = {
  confirmed: "border-leaf/20 bg-leaf/8 text-ink",
  expired: "border-sun/40 bg-sun/12 text-ink",
  cancelled: "border-brand/20 bg-brand/6 text-brand-deep",
  unavailable: "border-brand/20 bg-brand/6 text-brand-deep",
};

function describeCheckoutState(state: ClosedCheckoutState, orderNumber: number) {
  const messages: Record<ClosedCheckoutState, { title: string; detail: string }> = {
    confirmed: {
      title: `✅ ¡Listo! Tu pedido #${orderNumber} está confirmado.`,
      detail: "El equipo te va a escribir por WhatsApp con los datos de pago y entrega.",
    },
    expired: {
      title: "Este link venció.",
      detail: "Pedile uno nuevo al bot por WhatsApp y confirmás en un toque.",
    },
    cancelled: {
      title: `El pedido #${orderNumber} fue cancelado.`,
      detail: "Si querés hacerlo de nuevo, escribile al bot por WhatsApp.",
    },
    unavailable: {
      title: "Este link no es válido.",
      detail: "Pedile uno nuevo al bot por WhatsApp.",
    },
  };
  return messages[state];
}

export function CheckoutStateMessage({ state, orderNumber }: CheckoutStateMessageProps) {
  const { title, detail } = describeCheckoutState(state, orderNumber);
  return (
    <div role="status" className={`rounded-control border px-5 py-4 ${stateToneClasses[state]}`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{detail}</p>
    </div>
  );
}
