export type StockLevel = "out" | "low" | "available";

export const LOW_STOCK_THRESHOLD_UNITS = 50;

export function resolveStockLevel(stockUnits: number): StockLevel {
  if (stockUnits <= 0) return "out";
  if (stockUnits < LOW_STOCK_THRESHOLD_UNITS) return "low";
  return "available";
}
