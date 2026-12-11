"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationBadge } from "./NavigationBadge";
import { findActiveItemHref, listBottomBarItems, type NavigationBadgeCounts, type WorkspaceId } from "./navigation-items";

interface BottomNavigationProps {
  workspaceId: WorkspaceId;
  badgeCounts: NavigationBadgeCounts;
}

export function BottomNavigation({ workspaceId, badgeCounts }: BottomNavigationProps) {
  const pathname = usePathname();
  const items = listBottomBarItems(workspaceId);
  const activeHref = findActiveItemHref(items, pathname);

  return (
    <nav
      aria-label="Secciones"
      className="fixed inset-x-0 bottom-0 z-20 grid auto-cols-fr grid-flow-col border-t border-line bg-paper/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      {items.map((item) => {
        const isActive = item.href === activeHref;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex h-15 flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium transition-colors ${
              isActive ? "text-brand-deep" : "text-ink-faint hover:text-ink"
            }`}
          >
            <Icon aria-hidden className="size-5" strokeWidth={isActive ? 2.25 : 1.9} />
            {item.bottomBarLabel ?? item.label}
            <NavigationBadge
              count={badgeCounts[item.href]}
              label="pendientes"
              className="absolute top-1.5 left-1/2 ml-2"
            />
          </Link>
        );
      })}
    </nav>
  );
}
