import { Check } from "lucide-react";
import type { OrderStatus } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { ORDER_STATUS_FLOW } from "@/lib/orders/status";
import { StatusTrackMarker, type StepState } from "./StatusTrackMarker";

const LABEL_CLASSES: Record<StepState, string> = {
  done: "text-ink-soft",
  current: "font-semibold text-ink",
  upcoming: "text-ink-faint",
};

function resolveStepState(stepIndex: number, currentIndex: number): StepState {
  if (stepIndex < currentIndex) return "done";
  if (stepIndex === currentIndex) return "current";
  return "upcoming";
}

export function StatusTrack({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <p className="surface-card px-5 py-4 text-sm font-medium text-ink-soft">Este pedido fue cancelado.</p>
    );
  }

  const currentIndex = ORDER_STATUS_FLOW.indexOf(status);

  return (
    <div className="surface-card overflow-x-auto px-5 py-5">
      <ol aria-label="Recorrido del pedido" className="flex min-w-[34rem]">
        {ORDER_STATUS_FLOW.map((step, stepIndex) => {
          const state = resolveStepState(stepIndex, currentIndex);
          const isLastStep = stepIndex === ORDER_STATUS_FLOW.length - 1;
          return (
            <li key={step} aria-current={state === "current" ? "step" : undefined} className="flex flex-1 flex-col gap-2.5">
              <div className="flex items-center">
                <StatusTrackMarker state={state}>
                  {state === "done" && <Check aria-hidden className="size-3" strokeWidth={3} />}
                </StatusTrackMarker>
                {!isLastStep && (
                  <span
                    aria-hidden
                    className={`mx-2 h-px flex-1 ${stepIndex < currentIndex ? "bg-ink/40" : "bg-line-strong"}`}
                  />
                )}
              </div>
              <span className={`pr-2 text-sm ${LABEL_CLASSES[state]}`}>{ORDER_STATUS_LABELS[step]}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
