import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Workspace } from "@/components/layout/navigation-items";

interface WorkspaceChoiceCardProps {
  workspace: Workspace;
  pendingCount: number;
  pendingLabel: string;
}

export function WorkspaceChoiceCard({ workspace, pendingCount, pendingLabel }: WorkspaceChoiceCardProps) {
  const Icon = workspace.icon;
  const hasPending = pendingCount > 0;

  return (
    <Link
      href={workspace.homeHref}
      className="group surface-card flex h-full flex-col transition-[box-shadow,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised"
    >
      <div className="flex flex-1 flex-col gap-4 p-6">
        <span className="grid size-11 place-items-center rounded-control bg-muted text-ink transition-colors group-hover:bg-brand/10 group-hover:text-brand-deep">
          <Icon aria-hidden className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-ink">{workspace.label}</h2>
          <p className="mt-1 text-sm text-ink-soft">{workspace.description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-3.5 text-sm">
        <span className={`flex items-center gap-2 ${hasPending ? "text-ink" : "text-ink-faint"}`}>
          <span aria-hidden className={`size-1.5 rounded-full ${hasPending ? "bg-brand" : "bg-line-strong"}`} />
          <span className="font-semibold tabular-nums">{pendingCount}</span> {pendingLabel}
        </span>
        <span className="flex items-center gap-1 font-semibold text-ink">
          Entrar
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
