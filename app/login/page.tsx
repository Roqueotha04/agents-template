import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import { BrandBanner } from "@/components/layout/BrandBanner";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: "Ingresar" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="surface-card overflow-hidden">
          <BrandBanner className="h-28" />
          <div className="p-6 sm:p-8">
            <h1 className="text-xl font-semibold tracking-tight text-ink">Ingresá al sistema</h1>
            <p className="mt-1 mb-6 text-sm text-ink-soft">Pedidos, clientes, catálogo y atención por WhatsApp.</p>
            <LoginForm />
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-ink-faint">{BRAND_NAME} · Sistema de gestión interno</p>
      </div>
    </main>
  );
}
