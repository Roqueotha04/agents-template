import type { Task } from "@/lib/db/schema";
import { TaskRow } from "./TaskRow";

interface TaskListProps {
  tasks: readonly Task[];
  today: string;
}

export function TaskList({ tasks, today }: TaskListProps) {
  return (
    <ul className="divide-y divide-line">
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} today={today} />
      ))}
    </ul>
  );
}
