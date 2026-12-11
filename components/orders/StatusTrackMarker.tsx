import type { ReactNode } from "react";

export type StepState = "done" | "current" | "upcoming";

export function StatusTrackMarker({ state, children }: { state: StepState; children?: ReactNode }) {
  if (state === "current") {
    return (
      <span aria-hidden className="relative grid size-5 shrink-0 place-items-center">
        <span className="absolute inset-0 rounded-full bg-coral/25 motion-safe:animate-ping" />
        <span className="relative size-5 rounded-full border-[5px] border-coral bg-paper" />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={`grid size-5 shrink-0 place-items-center rounded-full ${
        state === "done" ? "bg-ink text-paper" : "border border-line-strong bg-paper"
      }`}
    >
      {children}
    </span>
  );
}
