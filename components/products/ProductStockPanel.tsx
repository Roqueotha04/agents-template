import { Panel } from "@/components/ui/Panel";
import { StockAdjustmentForm } from "./StockAdjustmentForm";
import { StockBadge } from "./StockBadge";

interface ProductStockPanelProps {
  productId: string;
  stockUnits: number;
  className?: string;
}

export function ProductStockPanel({ productId, stockUnits, className = "" }: ProductStockPanelProps) {
  return (
    <div id="stock" className={`scroll-mt-6 lg:sticky lg:top-10 ${className}`}>
      <Panel title="Stock" action={<StockBadge stockUnits={stockUnits} />}>
        <p className="text-[1.75rem] leading-none font-semibold tracking-tight text-ink tabular-nums">
          {stockUnits.toLocaleString("es-AR")}
        </p>
        <p className="mt-1 mb-5 text-sm text-ink-soft">
          unidades disponibles. Los pedidos las descuentan al confirmarse.
        </p>
        <StockAdjustmentForm productId={productId} />
      </Panel>
    </div>
  );
}
