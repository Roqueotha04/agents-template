export function NeedsHumanLabel() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium whitespace-nowrap text-brand-deep">
      <span aria-hidden className="size-1.5 rounded-full bg-brand motion-safe:animate-pulse" />
      Necesita humano
    </span>
  );
}
