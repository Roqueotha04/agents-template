"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { EASE_OUT_QUINT } from "@/components/motion/easing";
import { NavigationBadge } from "./NavigationBadge";
import type { NavigationItem } from "./navigation-items";

interface SidebarLinkProps {
  item: NavigationItem;
  isActive: boolean;
  badgeCount: number | undefined;
}

export function SidebarLink({ item, isActive, badgeCount }: SidebarLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={`relative flex h-9 items-center gap-2.5 rounded-control px-3 text-sm font-medium transition-colors ${
        isActive ? "text-brand-deep" : "text-ink-soft hover:bg-muted hover:text-ink"
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="sidebar-active-item"
          aria-hidden
          className="absolute inset-0 rounded-control bg-brand/8 ring-1 ring-brand/12"
          transition={{ duration: 0.28, ease: EASE_OUT_QUINT }}
        />
      )}
      <Icon aria-hidden className="relative size-[1.0625rem] shrink-0" strokeWidth={isActive ? 2.25 : 2} />
      <span className="relative flex-1 truncate">{item.label}</span>
      <NavigationBadge count={badgeCount} label="pendientes" className="relative" />
    </Link>
  );
}
