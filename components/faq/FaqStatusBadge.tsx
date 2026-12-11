export function FaqStatusBadge({ isActive }: { isActive: boolean }) {
  return isActive ? (
    <span className="shrink-0 rounded-full bg-leaf/12 px-2.5 py-0.5 text-xs font-medium text-leaf">Activa</span>
  ) : (
    <span className="shrink-0 rounded-full bg-ink/8 px-2.5 py-0.5 text-xs font-medium text-ink-soft">Pausada</span>
  );
}
