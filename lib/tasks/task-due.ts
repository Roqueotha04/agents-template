export type TaskDueState = "overdue" | "today" | "upcoming" | "none";

const argentinaIsoDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Argentina/Buenos_Aires",
});

export function todayInArgentina(): string {
  return argentinaIsoDateFormatter.format(new Date());
}

export function resolveTaskDueState(dueOn: string | null, today: string): TaskDueState {
  if (!dueOn) return "none";
  if (dueOn < today) return "overdue";
  if (dueOn === today) return "today";
  return "upcoming";
}
