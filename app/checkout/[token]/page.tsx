import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutCard } from "@/components/checkout/CheckoutCard";
import { BRAND_NAME } from "@/lib/brand";
import { findCheckoutByToken } from "@/lib/checkout/checkout-queries";

export const metadata: Metadata = {
  title: { absolute: `Confirmá tu pedido · ${BRAND_NAME}` },
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({ params }: PageProps<"/checkout/[token]">) {
  const { token } = await params;
  const checkout = await findCheckoutByToken(token);
  if (!checkout) notFound();

  return <CheckoutCard token={token} checkout={checkout} />;
}
