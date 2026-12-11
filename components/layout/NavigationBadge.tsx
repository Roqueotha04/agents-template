interface NavigationBadgeProps {
  count: number | undefined;
  label: string;
  className?: string;
}

export function NavigationBadge({ count, label, className = "" }: NavigationBadgeProps) {
  if (!count) return null;
  return (
    <span
      aria-label={`${count} ${label}`}
      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[0.6875rem] font-semibold text-ink tabular-nums ${className}`}
    >
      {count}
    </span>
  );
}
