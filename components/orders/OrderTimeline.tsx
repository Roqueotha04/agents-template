import type { OrderEvent } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/format";
import { describeEventActor, describeOrderEvent } from "@/lib/orders/event-descriptions";

export function OrderTimeline({ events }: { events: readonly OrderEvent[] }) {
  return (
    <ol className="relative flex flex-col gap-5 border-l border-line-strong pl-5">
      {events.map((event) => (
        <li key={event.id} className="relative">
          <span
            aria-hidden
            className={`absolute top-1.5 -left-[1.5625rem] size-2.5 rounded-full ring-4 ring-paper ${
              event.kind === "status_changed" ? "bg-ink" : "bg-sun"
            }`}
          />
          <p className="text-sm font-medium text-ink">{describeOrderEvent(event)}</p>
          {event.note && <p className="mt-0.5 text-sm text-ink-soft">{event.note}</p>}
          <p className="mt-0.5 font-mono text-xs text-ink-faint">
            {formatDateTime(event.createdAt)} · {describeEventActor(event)}
          </p>
        </li>
      ))}
    </ol>
  );
}
