import { OrderRuleError } from "@/lib/orders/order-errors";

export function toolResult(payload: object): string {
  return JSON.stringify(payload);
}

export function toolProblem(message: string): string {
  return JSON.stringify({ error: message });
}

export async function guardOrderRules(operation: () => Promise<string>): Promise<string> {
  try {
    return await operation();
  } catch (error) {
    if (error instanceof OrderRuleError) return toolProblem(error.message);
    throw error;
  }
}
