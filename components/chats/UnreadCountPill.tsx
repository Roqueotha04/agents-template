export function UnreadCountPill({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      aria-label={`${count} sin leer`}
      className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[0.6875rem] font-semibold text-ink tabular-nums"
    >
      {count}
    </span>
  );
}
