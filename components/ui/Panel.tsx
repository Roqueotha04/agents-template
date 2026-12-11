import type { ReactNode } from "react";

interface PanelProps {
  title?: string;
  action?: ReactNode;
  flush?: boolean;
  className?: string;
  children: ReactNode;
}

export function Panel({ title, action, flush = false, className = "", children }: PanelProps) {
  return (
    <section className={`surface-card overflow-hidden ${className}`}>
      {(title || action) && (
        <header className="flex min-h-13 items-center justify-between gap-3 border-b border-line px-5 py-3">
          {title && <h2 className="text-[0.9375rem] font-semibold text-ink">{title}</h2>}
          {action}
        </header>
      )}
      <div className={flush ? "" : "p-5 sm:p-6"}>{children}</div>
    </section>
  );
}
