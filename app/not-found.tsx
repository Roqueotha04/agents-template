import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="font-mono text-sm text-ink-faint">Error 404</p>
      <h1 className="text-2xl font-semibold tracking-tight text-ink">No encontramos esa página</h1>
      <p className="max-w-sm text-sm text-ink-soft">Puede que el pedido o el cliente ya no exista.</p>
      <LinkButton href="/espacios" className="mt-3">
        Volver al inicio
      </LinkButton>
    </main>
  );
}
