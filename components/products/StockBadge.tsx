import { resolveStockLevel, type StockLevel } from "@/lib/products/stock-level";

const stockLevelClasses: Record<StockLevel, string> = {
  out: "bg-brand/12 text-brand-deep",
  low: "bg-sun/30 text-ink",
  available: "bg-leaf/12 text-leaf",
};

function describeStock(stockUnits: number, level: StockLevel): string {
  if (level === "out") return "Sin stock";
  if (level === "low") return `Pocas: ${stockUnits}`;
  return `${stockUnits.toLocaleString("es-AR")} unidades`;
}

export function StockBadge({ stockUnits }: { stockUnits: number }) {
  const level = resolveStockLevel(stockUnits);
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums ${stockLevelClasses[level]}`}
    >
      {describeStock(stockUnits, level)}
    </span>
  );
}
