"use server";

import { revalidatePath } from "next/cache";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { completeTask, createTask, deleteTask, reopenTask } from "@/lib/tasks/task-mutations";
import { parseTaskForm } from "@/lib/tasks/task-schema";
import { isUuid } from "@/lib/uuid";

const TASKS_PATH = "/tareas";

export async function createTaskAction(_previousState: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireAdminActor();
  const parsed = parseTaskForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  await createTask(parsed.data, actor);
  revalidatePath(TASKS_PATH, "layout");
  return {};
}

async function runTaskMutation(taskId: string, mutation: (taskId: string) => Promise<void>): Promise<void> {
  await requireAdminActor();
  if (!isUuid(taskId)) return;
  await mutation(taskId);
  revalidatePath(TASKS_PATH, "layout");
}

export async function completeTaskAction(taskId: string): Promise<void> {
  await runTaskMutation(taskId, completeTask);
}

export async function reopenTaskAction(taskId: string): Promise<void> {
  await runTaskMutation(taskId, reopenTask);
}

export async function deleteTaskAction(taskId: string): Promise<void> {
  await runTaskMutation(taskId, deleteTask);
}
