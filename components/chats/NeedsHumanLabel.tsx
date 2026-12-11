export function NeedsHumanLabel() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium whitespace-nowrap text-coral-deep">
      <span aria-hidden className="size-1.5 rounded-full bg-coral motion-safe:animate-pulse" />
      Necesita humano
    </span>
  );
}
