import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { faqEntries } from "@/lib/db/schema";
import type { FaqInput } from "./faq-schema";

export async function createFaqEntry(input: FaqInput) {
  const [entry] = await getDb().insert(faqEntries).values(input).returning({ id: faqEntries.id });
  return entry;
}

export async function updateFaqEntry(faqId: string, input: FaqInput) {
  await getDb().update(faqEntries).set(input).where(eq(faqEntries.id, faqId));
}

export async function deleteFaqEntry(faqId: string) {
  await getDb().delete(faqEntries).where(eq(faqEntries.id, faqId));
}
