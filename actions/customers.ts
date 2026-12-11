"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { createCustomer, updateCustomer } from "@/lib/customers/customer-mutations";
import { parseCustomerForm } from "@/lib/customers/customer-schema";
import { isUniqueViolation } from "@/lib/db/errors";
import { toFieldErrors, type FormState } from "@/lib/form-state";

const DUPLICATE_CONTACT: FormState = {
  message: "Ya hay un cliente con ese teléfono, Instagram o DNI. Buscalo en la lista antes de crearlo de nuevo.",
};

export async function saveCustomer(
  customerId: string | null,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = parseCustomerForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  let savedCustomerId = customerId;
  try {
    if (customerId) await updateCustomer(customerId, parsed.data);
    else savedCustomerId = (await createCustomer(parsed.data)).id;
  } catch (error) {
    if (isUniqueViolation(error)) return DUPLICATE_CONTACT;
    throw error;
  }

  revalidatePath("/clientes");
  redirect(`/clientes/${savedCustomerId}`);
}
