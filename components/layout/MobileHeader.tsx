import { BrandLogo } from "./BrandLogo";
import { LogoutButton } from "./LogoutButton";
import type { WorkspaceId } from "./navigation-items";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";

interface MobileHeaderProps {
  workspaceId: WorkspaceId;
  chatsNeedingHuman: number;
}

export function MobileHeader({ workspaceId, chatsNeedingHuman }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-paper/92 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <BrandLogo className="h-8 w-22 max-[380px]:hidden" />
      <WorkspaceSwitcher
        currentWorkspaceId={workspaceId}
        chatsNeedingHuman={chatsNeedingHuman}
        className="ml-auto"
      />
      <LogoutButton />
    </header>
  );
}
