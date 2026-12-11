import type { Metadata } from "next";
import { CompletedTasksDisclosure } from "@/components/tasks/CompletedTasksDisclosure";
import { NewTaskForm } from "@/components/tasks/NewTaskForm";
import { OperationalTaskList } from "@/components/tasks/OperationalTaskList";
import { TaskList } from "@/components/tasks/TaskList";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { listOperationalTasks } from "@/lib/tasks/operational-tasks";
import { todayInArgentina } from "@/lib/tasks/task-due";
import { listOpenTasks, listRecentlyCompletedTasks } from "@/lib/tasks/task-queries";

export const metadata: Metadata = { title: "Tareas pendientes" };

export default async function TasksPage() {
  const [operationalTasks, openTasks, completedTasks] = await Promise.all([
    listOperationalTasks(),
    listOpenTasks(),
    listRecentlyCompletedTasks(),
  ]);
  const today = todayInArgentina();

  return (
    <>
      <PageHeader
        eyebrow="Operación"
        title="Tareas pendientes"
        description="Lo que el sistema detecta solo y lo que anotes vos, en un mismo lugar."
      />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <Panel title="Mis tareas" flush>
          <div className="border-b border-line p-4 sm:p-5">
            <NewTaskForm />
          </div>
          {openTasks.length > 0 ? (
            <TaskList tasks={openTasks} today={today} />
          ) : (
            <p className="px-5 py-6 text-sm text-ink-soft">No tenés tareas anotadas. Agregá la primera arriba.</p>
          )}
          <CompletedTasksDisclosure tasks={completedTasks} today={today} />
        </Panel>
        <Panel title="Lo que pide el sistema" flush>
          <OperationalTaskList tasks={operationalTasks} />
        </Panel>
      </div>
    </>
  );
}
