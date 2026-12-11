import type { FormState } from "@/lib/form-state";

export interface StockAdjustmentState extends FormState {
  updatedStockUnits?: number;
}
