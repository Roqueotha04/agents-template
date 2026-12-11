import { Panel } from "@/components/ui/Panel";
import { formatCurrency } from "@/lib/format";

interface MonthSummaryProps {
  orderCount: number;
  revenueCents: number;
}

export function MonthSummary({ orderCount, revenueCents }: MonthSummaryProps) {
  return (
    <Panel title="Este mes">
      <dl className="flex flex-col gap-4">
        <div>
          <dt className="text-xs text-ink-faint">Vendido</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink tabular-nums">
            {formatCurrency(revenueCents)}
          </dd>
        </div>
        <div className="border-t border-line pt-4">
          <dt className="text-xs text-ink-faint">Pedidos sin cancelar</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink tabular-nums">{orderCount}</dd>
        </div>
      </dl>
    </Panel>
  );
}
