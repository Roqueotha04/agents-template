"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { isUniqueViolation } from "@/lib/db/errors";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { createProduct, updateProduct } from "@/lib/products/product-mutations";
import { parseProductForm } from "@/lib/products/product-schema";

const DUPLICATE_PRODUCT: FormState = {
  fieldErrors: { name: ["Ya existe un producto con ese nombre"] },
  message: "Revisá los campos marcados.",
};

export async function saveProduct(
  productId: string | null,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = parseProductForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  try {
    if (productId) await updateProduct(productId, parsed.data);
    else await createProduct(parsed.data);
  } catch (error) {
    if (isUniqueViolation(error)) return DUPLICATE_PRODUCT;
    throw error;
  }

  revalidatePath("/productos");
  redirect("/productos");
}
