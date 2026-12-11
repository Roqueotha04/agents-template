const baseChipClasses =
  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors";

export function filterChipClasses(isActive: boolean): string {
  return isActive
    ? `${baseChipClasses} bg-ink text-paper shadow-control`
    : `${baseChipClasses} border border-line bg-paper text-ink-soft hover:border-line-strong hover:text-ink`;
}
