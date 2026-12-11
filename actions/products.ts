"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import { requireAdmin } from "@/lib/auth/dal";
import { isCheckViolation, isUniqueViolation } from "@/lib/db/errors";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { adjustProductStock, createProduct, updateProduct } from "@/lib/products/product-mutations";
import {
  parseNewProductForm,
  parseProductDetailsForm,
  parseStockAdjustmentForm,
} from "@/lib/products/product-schema";
import type { StockAdjustmentState } from "@/lib/products/stock-adjustment-state";
import { isUuid } from "@/lib/uuid";

const PRODUCTS_PATH = "/productos";

const DUPLICATE_SLUG: FormState = {
  fieldErrors: { slug: ["Ya hay otro producto con ese slug. Cambialo o cambiá el nombre."] },
  message: "Revisá los campos marcados.",
};

const UNKNOWN_PRODUCT: FormState = { message: "No encontramos ese producto. Volvé al catálogo y probá de nuevo." };

const NOT_ENOUGH_STOCK: StockAdjustmentState = {
  fieldErrors: { units: ["No hay tantas unidades para descontar"] },
};

async function persistProduct(productId: string | null, formData: FormData): Promise<FormState | null> {
  if (productId) {
    const parsed = parseProductDetailsForm(formData);
    if (!parsed.success) return toFieldErrors(parsed.error);
    await updateProduct(productId, parsed.data);
    return null;
  }

  const parsed = parseNewProductForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);
  await createProduct(parsed.data);
  return null;
}

export async function saveProduct(
  productId: string | null,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  if (productId && !isUuid(productId)) return UNKNOWN_PRODUCT;

  try {
    const validationErrors = await persistProduct(productId, formData);
    if (validationErrors) return validationErrors;
  } catch (error) {
    if (isUniqueViolation(error)) return DUPLICATE_SLUG;
    throw error;
  }

  revalidatePath(PRODUCTS_PATH);
  redirect(PRODUCTS_PATH);
}

export async function adjustStock(
  productId: string,
  _previousState: StockAdjustmentState,
  formData: FormData,
): Promise<StockAdjustmentState> {
  const actor = await requireAdminActor();
  if (!isUuid(productId)) return UNKNOWN_PRODUCT;
  const parsed = parseStockAdjustmentForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  try {
    const product = await adjustProductStock(productId, parsed.data, actor);
    if (!product) return UNKNOWN_PRODUCT;
    revalidatePath(PRODUCTS_PATH, "layout");
    return { updatedStockUnits: product.stockUnits };
  } catch (error) {
    if (isCheckViolation(error)) return NOT_ENOUGH_STOCK;
    throw error;
  }
}
