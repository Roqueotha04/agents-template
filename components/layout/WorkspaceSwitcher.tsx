import Link from "next/link";
import { NavigationBadge } from "./NavigationBadge";
import { WORKSPACE_ORDER, WORKSPACES, type WorkspaceId } from "./navigation-items";

interface WorkspaceSwitcherProps {
  currentWorkspaceId: WorkspaceId;
  chatsNeedingHuman: number;
  className?: string;
}

export function WorkspaceSwitcher({ currentWorkspaceId, chatsNeedingHuman, className = "" }: WorkspaceSwitcherProps) {
  return (
    <nav aria-label="Espacio de trabajo" className={`grid grid-cols-2 gap-1 rounded-control bg-muted p-1 ${className}`}>
      {WORKSPACE_ORDER.map((workspaceId) => {
        const workspace = WORKSPACES[workspaceId];
        const isCurrent = workspaceId === currentWorkspaceId;
        return (
          <Link
            key={workspaceId}
            href={workspace.homeHref}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex h-8 items-center justify-center gap-1.5 rounded-[0.5rem] px-2.5 text-sm font-medium transition-[background-color,color,box-shadow] ${
              isCurrent ? "bg-paper text-ink shadow-control" : "text-ink-soft hover:text-ink"
            }`}
          >
            {workspace.label}
            {workspaceId === "atencion" && (
              <NavigationBadge count={chatsNeedingHuman} label="chats esperan a una persona" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
