import { completeTaskAction, deleteTaskAction, reopenTaskAction } from "@/actions/tasks";
import type { Task } from "@/lib/db/schema";
import { DeleteTaskButton } from "./DeleteTaskButton";
import { TaskDueLabel } from "./TaskDueLabel";
import { TaskToggleButton } from "./TaskToggleButton";

interface TaskRowProps {
  task: Task;
  today: string;
}

export function TaskRow({ task, today }: TaskRowProps) {
  const isCompleted = task.completedAt !== null;
  const toggleAction = isCompleted ? reopenTaskAction : completeTaskAction;

  return (
    <li className="flex items-start gap-3 px-4 py-3 sm:px-5">
      <form action={toggleAction.bind(null, task.id)} className="pt-0.5">
        <TaskToggleButton isCompleted={isCompleted} taskTitle={task.title} />
      </form>
      <div className="min-w-0 flex-1">
        <p className={`text-[0.9375rem] break-words ${isCompleted ? "text-ink-faint line-through" : "text-ink"}`}>
          {task.title}
        </p>
        {!isCompleted && <TaskDueLabel dueOn={task.dueOn} today={today} />}
      </div>
      <form action={deleteTaskAction.bind(null, task.id)}>
        <DeleteTaskButton taskTitle={task.title} />
      </form>
    </li>
  );
}
