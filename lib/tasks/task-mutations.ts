import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { tasks } from "@/lib/db/schema";
import type { Actor } from "@/lib/orders/actor";
import type { TaskInput } from "./task-schema";

export async function createTask(input: TaskInput, actor: Actor) {
  await getDb().insert(tasks).values({ ...input, createdByName: actor.name });
}

export async function completeTask(taskId: string) {
  await getDb().update(tasks).set({ completedAt: new Date() }).where(eq(tasks.id, taskId));
}

export async function reopenTask(taskId: string) {
  await getDb().update(tasks).set({ completedAt: null }).where(eq(tasks.id, taskId));
}

export async function deleteTask(taskId: string) {
  await getDb().delete(tasks).where(eq(tasks.id, taskId));
}
