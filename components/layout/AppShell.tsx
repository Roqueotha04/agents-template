import type { ReactNode } from "react";
import { BottomNavigation } from "./BottomNavigation";
import { BrandLogo } from "./BrandLogo";
import { MobileHeader } from "./MobileHeader";
import type { NavigationBadgeCounts, WorkspaceId } from "./navigation-items";
import { SidebarAccount } from "./SidebarAccount";
import { SidebarNavigation } from "./SidebarNavigation";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";

const MAIN_WIDTH_CLASSES: Record<WorkspaceId, string> = {
  gestion: "max-w-6xl",
  atencion: "max-w-[90rem]",
};

interface AppShellProps {
  workspaceId: WorkspaceId;
  adminName: string;
  chatsNeedingHuman: number;
  badgeCounts: NavigationBadgeCounts;
  floatingAction?: ReactNode;
  children: ReactNode;
}

export function AppShell({
  workspaceId,
  adminName,
  chatsNeedingHuman,
  badgeCounts,
  floatingAction,
  children,
}: AppShellProps) {
  const bottomSpacingClasses = floatingAction ? "pb-36 lg:pb-28" : "pb-28 lg:pb-14";

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-paper/70 lg:flex">
        <div className="flex flex-col gap-4 border-b border-line px-4 pt-5 pb-4">
          <BrandLogo />
          <WorkspaceSwitcher currentWorkspaceId={workspaceId} chatsNeedingHuman={chatsNeedingHuman} />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <SidebarNavigation workspaceId={workspaceId} badgeCounts={badgeCounts} />
        </div>
        <div className="p-3">
          <SidebarAccount adminName={adminName} />
        </div>
      </aside>

      <MobileHeader workspaceId={workspaceId} chatsNeedingHuman={chatsNeedingHuman} />

      <main
        className={`mx-auto w-full px-4 pt-6 sm:px-6 lg:px-10 lg:pt-10 ${bottomSpacingClasses} ${MAIN_WIDTH_CLASSES[workspaceId]}`}
      >
        {children}
      </main>

      <BottomNavigation workspaceId={workspaceId} badgeCounts={badgeCounts} />
      {floatingAction}
    </div>
  );
}
