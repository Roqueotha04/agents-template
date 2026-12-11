import type { Task } from "@/lib/db/schema";
import { TaskList } from "./TaskList";

interface CompletedTasksDisclosureProps {
  tasks: readonly Task[];
  today: string;
}

export function CompletedTasksDisclosure({ tasks, today }: CompletedTasksDisclosureProps) {
  if (tasks.length === 0) return null;

  return (
    <details className="group border-t border-line">
      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-ink-soft hover:text-ink sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Ver completadas ({tasks.length})</span>
        <span className="hidden group-open:inline">Ocultar completadas</span>
      </summary>
      <TaskList tasks={tasks} today={today} />
    </details>
  );
}
