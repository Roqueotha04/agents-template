import Image from "next/image";
import type { ReactNode } from "react";

export function CheckoutFrame({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh items-start justify-center px-4 py-8 sm:items-center sm:py-12">
      <article className="w-full max-w-lg overflow-hidden rounded-card border border-line bg-paper shadow-raised">
        <header className="relative h-24 bg-coral">
          <Image src="/logo-deseado.jpg" alt="Deseado" fill sizes="512px" priority className="object-cover" />
        </header>
        <div className="flex flex-col gap-6 p-5 sm:p-8">{children}</div>
      </article>
    </main>
  );
}
