import type { Metadata } from "next";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { LogoutButton } from "@/components/layout/LogoutButton";
import { WORKSPACE_ORDER, WORKSPACES, type WorkspaceId } from "@/components/layout/navigation-items";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { WorkspaceChoiceCard } from "@/components/workspaces/WorkspaceChoiceCard";
import { requireAdmin } from "@/lib/auth/dal";
import { countConversationsNeedingHuman } from "@/lib/conversations/conversation-queries";
import { countPendingOrders } from "@/lib/orders/order-queries";

export const metadata: Metadata = { title: "Elegí dónde trabajar" };

const PENDING_LABELS: Record<WorkspaceId, string> = {
  gestion: "pedidos pendientes",
  atencion: "chats esperan a una persona",
};

export default async function WorkspacesPage() {
  const [admin, pendingOrders, chatsNeedingHuman] = await Promise.all([
    requireAdmin(),
    countPendingOrders(),
    countConversationsNeedingHuman(),
  ]);
  const pendingCounts: Record<WorkspaceId, number> = { gestion: pendingOrders, atencion: chatsNeedingHuman };
  const firstName = admin.name.split(" ")[0];

  return (
    <main className="flex min-h-dvh flex-col px-4 py-6 sm:px-6">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between">
        <BrandLogo className="h-9 w-28" />
        <LogoutButton />
      </header>

      <section aria-labelledby="workspaces-title" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-10">
        <p className="text-sm text-ink-faint">Hola, {firstName}</p>
        <h1 id="workspaces-title" className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          ¿Dónde arrancás hoy?
        </h1>
        <p className="mt-2 max-w-prose text-sm text-ink-soft">
          Podés pasar de un espacio al otro en cualquier momento desde el selector de arriba del menú.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {WORKSPACE_ORDER.map((workspaceId, index) => (
            <StaggerItem key={workspaceId} index={index}>
              <WorkspaceChoiceCard
                workspace={WORKSPACES[workspaceId]}
                pendingCount={pendingCounts[workspaceId]}
                pendingLabel={PENDING_LABELS[workspaceId]}
              />
            </StaggerItem>
          ))}
        </ul>
      </section>
    </main>
  );
}
