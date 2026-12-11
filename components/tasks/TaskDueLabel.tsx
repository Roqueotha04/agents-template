import { formatShortDate } from "@/lib/format";
import { resolveTaskDueState, type TaskDueState } from "@/lib/tasks/task-due";

const dueStateClasses: Record<Exclude<TaskDueState, "none">, string> = {
  overdue: "text-brand-deep font-medium",
  today: "text-ink font-medium",
  upcoming: "text-ink-faint",
};

function describeDueDate(dueOn: string, state: TaskDueState): string {
  if (state === "today") return "Hoy";
  const formattedDate = formatShortDate(new Date(`${dueOn}T12:00:00-03:00`));
  return state === "overdue" ? `Venció el ${formattedDate}` : `Para el ${formattedDate}`;
}

interface TaskDueLabelProps {
  dueOn: string | null;
  today: string;
}

export function TaskDueLabel({ dueOn, today }: TaskDueLabelProps) {
  const state = resolveTaskDueState(dueOn, today);
  if (!dueOn || state === "none") return null;
  return <p className={`text-xs tabular-nums ${dueStateClasses[state]}`}>{describeDueDate(dueOn, state)}</p>;
}
