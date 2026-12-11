"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdminActor } from "@/lib/auth/admin-actor";
import { toFieldErrors, type FormState } from "@/lib/form-state";
import { OrderRuleError } from "@/lib/orders/order-errors";
import {
  addOrderNote,
  changeOrderStatus,
  createOrder,
  replaceOrderItems,
} from "@/lib/orders/order-mutations";
import {
  parseOrderForm,
  parseOrderLinesForm,
  statusChangeSchema,
} from "@/lib/orders/order-schema";

function toRuleErrorState(error: unknown): FormState {
  if (error instanceof OrderRuleError) return { message: error.message };
  throw error;
}

function revalidateOrder(orderId: string) {
  revalidatePath(`/pedidos/${orderId}`);
  revalidatePath("/pedidos");
  revalidatePath("/");
}

export async function createOrderAction(_previousState: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireAdminActor();
  const parsed = parseOrderForm(formData);
  if (!parsed.success) return toFieldErrors(parsed.error);

  let createdOrderId: string;
  try {
    createdOrderId = (await createOrder(parsed.data, actor)).id;
  } catch (error) {
    return toRuleErrorState(error);
  }

  revalidateOrder(createdOrderId);
  redirect(`/pedidos/${createdOrderId}`);
}

export async function changeOrderStatusAction(
  orderId: string,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await requireAdminActor();
  const parsed = statusChangeSchema.safeParse({
    toStatus: formData.get("toStatus"),
    note: formData.get("note"),
  });
  if (!parsed.success) return { message: "Elegí un estado válido." };

  try {
    await changeOrderStatus(orderId, parsed.data.toStatus, actor, parsed.data.note);
  } catch (error) {
    return toRuleErrorState(error);
  }

  revalidateOrder(orderId);
  return {};
}

export async function updateOrderItemsAction(
  orderId: string,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await requireAdminActor();
  const parsed = parseOrderLinesForm(formData);
  if (!parsed.success) return { fieldErrors: { lines: z.flattenError(parsed.error).formErrors } };

  try {
    await replaceOrderItems(orderId, parsed.data, actor);
  } catch (error) {
    return toRuleErrorState(error);
  }

  revalidateOrder(orderId);
  redirect(`/pedidos/${orderId}`);
}

const noteSchema = z.string().trim().min(1, { error: "Escribí la nota" }).max(1000);

export async function addOrderNoteAction(
  orderId: string,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await requireAdminActor();
  const parsed = noteSchema.safeParse(formData.get("note"));
  if (!parsed.success) return { fieldErrors: { note: z.flattenError(parsed.error).formErrors } };

  await addOrderNote(orderId, parsed.data, actor);
  revalidateOrder(orderId);
  return {};
}
