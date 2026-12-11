"use server";

import { revalidatePath } from "next/cache";
import { confirmOrderFromCheckout } from "@/lib/checkout/confirm-checkout";
import type { FormState } from "@/lib/form-state";
import { OrderRuleError } from "@/lib/orders/order-errors";

export async function confirmCheckoutAction(
  token: string,
  _previousState: FormState,
  _formData: FormData,
): Promise<FormState> {
  try {
    await confirmOrderFromCheckout(token);
  } catch (error) {
    if (error instanceof OrderRuleError) return { message: error.message };
    throw error;
  }

  revalidatePath(`/checkout/${token}`);
  return {};
}
