import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

interface AgentSectionCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  workspaceLabel?: string;
}

export function AgentSectionCard({ href, icon: Icon, title, description, workspaceLabel }: AgentSectionCardProps) {
  return (
    <Link
      href={href}
      className="group surface-card flex h-full flex-col gap-3 p-5 transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-raised"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-9 place-items-center rounded-control bg-muted text-ink">
          <Icon aria-hidden className="size-[1.0625rem]" />
        </span>
        <ArrowUpRight
          aria-hidden
          className="size-4 text-ink-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
        />
      </div>
      <div>
        <h2 className="flex items-center gap-2 font-semibold text-ink">
          {title}
          {workspaceLabel && (
            <span className="rounded-full border border-line px-2 py-px text-[0.6875rem] font-medium text-ink-faint">
              {workspaceLabel}
            </span>
          )}
        </h2>
        <p className="mt-1 text-sm text-ink-soft">{description}</p>
      </div>
    </Link>
  );
}
