"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import { FAQ_LIST_PATH } from "@/lib/faq/faq-filters";
import { createFaqEntry, deleteFaqEntry, updateFaqEntry } from "@/lib/faq/faq-mutations";
import { parseFaqForm } from "@/lib/faq/faq-schema";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { isUuid } from "@/lib/uuid";

const UNKNOWN_FAQ: FormState = { message: "No encontramos esa pregunta. Volvé a la lista y probá de nuevo." };

export async function saveFaqEntryAction(
  faqId: string | null,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdminActor();
  if (faqId && !isUuid(faqId)) return UNKNOWN_FAQ;
  const parsed = parseFaqForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  if (faqId) await updateFaqEntry(faqId, parsed.data);
  else await createFaqEntry(parsed.data);

  revalidatePath(FAQ_LIST_PATH);
  redirect(FAQ_LIST_PATH);
}

export async function deleteFaqEntryAction(faqId: string): Promise<void> {
  await requireAdminActor();
  if (isUuid(faqId)) await deleteFaqEntry(faqId);

  revalidatePath(FAQ_LIST_PATH);
  redirect(FAQ_LIST_PATH);
}
