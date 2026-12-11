"use client";

import { usePathname } from "next/navigation";
import { findActiveItemHref, listWorkspaceItems, WORKSPACES, type NavigationBadgeCounts, type WorkspaceId } from "./navigation-items";
import { SidebarLink } from "./SidebarLink";

interface SidebarNavigationProps {
  workspaceId: WorkspaceId;
  badgeCounts: NavigationBadgeCounts;
}

export function SidebarNavigation({ workspaceId, badgeCounts }: SidebarNavigationProps) {
  const pathname = usePathname();
  const activeHref = findActiveItemHref(listWorkspaceItems(workspaceId), pathname);

  return (
    <nav aria-label="Secciones" className="flex flex-col gap-6">
      {WORKSPACES[workspaceId].sections.map((section) => (
        <div key={section.title}>
          <p className="mb-1.5 px-3 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
            {section.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => (
              <li key={item.href}>
                <SidebarLink item={item} isActive={item.href === activeHref} badgeCount={badgeCounts[item.href]} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
