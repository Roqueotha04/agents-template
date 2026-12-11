import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { OperationalTask } from "@/lib/tasks/operational-tasks";

export function OperationalTaskList({ tasks }: { tasks: readonly OperationalTask[] }) {
  if (tasks.length === 0) {
    return <p className="px-5 py-6 text-sm text-ink-soft">Todo al día: no hay pedidos, stock ni chats esperando.</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {tasks.map((task) => (
        <li key={task.id}>
          <Link
            href={task.href}
            className="group flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:px-5"
          >
            <span className="grid h-8 min-w-8 place-items-center rounded-full bg-brand/12 px-2 text-sm font-semibold text-brand-deep tabular-nums">
              {task.count}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink">{task.title}</p>
              <p className="truncate text-[0.8125rem] text-ink-faint">{task.description}</p>
            </div>
            <ChevronRight aria-hidden className="size-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
