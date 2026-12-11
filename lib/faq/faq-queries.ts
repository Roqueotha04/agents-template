import "server-only";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { faqEntries, type FaqCategory } from "@/lib/db/schema";

export async function listFaqEntries(category?: FaqCategory) {
  return getDb()
    .select()
    .from(faqEntries)
    .where(category ? eq(faqEntries.category, category) : undefined)
    .orderBy(asc(faqEntries.category), asc(faqEntries.question));
}

export async function findFaqEntryById(faqId: string) {
  const [entry] = await getDb().select().from(faqEntries).where(eq(faqEntries.id, faqId));
  return entry ?? null;
}
