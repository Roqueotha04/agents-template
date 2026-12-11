export function ProductStatusPill({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isActive ? "border border-line text-ink-soft" : "bg-ink/8 text-ink-soft"
      }`}
    >
      {isActive ? "Activo" : "Pausado"}
    </span>
  );
}
