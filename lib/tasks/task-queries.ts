import "server-only";
import { asc, count, desc, isNotNull, isNull, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { tasks } from "@/lib/db/schema";

const RECENTLY_COMPLETED_LIMIT = 10;

export async function listOpenTasks() {
  return getDb()
    .select()
    .from(tasks)
    .where(isNull(tasks.completedAt))
    .orderBy(sql`${tasks.dueOn} asc nulls last`, asc(tasks.createdAt));
}

export async function listRecentlyCompletedTasks() {
  return getDb()
    .select()
    .from(tasks)
    .where(isNotNull(tasks.completedAt))
    .orderBy(desc(tasks.completedAt))
    .limit(RECENTLY_COMPLETED_LIMIT);
}

export async function countOpenTasks() {
  const [result] = await getDb().select({ total: count() }).from(tasks).where(isNull(tasks.completedAt));
  return result?.total ?? 0;
}
