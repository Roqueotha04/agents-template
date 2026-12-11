import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";

export default function CheckoutNotFound() {
  return (
    <CheckoutFrame>
      <h1 className="text-xl font-semibold tracking-tight text-ink">Este link no es válido</h1>
      <p className="text-sm text-ink-soft">
        Puede que esté mal copiado. Pedile uno nuevo al bot por WhatsApp y confirmás tu pedido en un toque.
      </p>
    </CheckoutFrame>
  );
}
