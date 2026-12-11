import { LogoutButton } from "./LogoutButton";

export function SidebarAccount({ adminName }: { adminName: string }) {
  const initial = adminName.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="flex items-center gap-3 rounded-card border border-line bg-paper p-2.5 shadow-control">
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full bg-brand/12 text-sm font-semibold text-brand-deep"
      >
        {initial}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink">{adminName}</p>
        <p className="text-xs text-ink-faint">Administración</p>
      </div>
      <LogoutButton />
    </div>
  );
}
