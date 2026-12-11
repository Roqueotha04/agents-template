import Link from "next/link";
import { STATUS_DOT_CLASSES } from "@/components/orders/status-styles";
import { Panel } from "@/components/ui/Panel";
import { TextLink } from "@/components/ui/TextLink";
import type { OrderStatus } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { ORDER_STATUS_FLOW } from "@/lib/orders/status";

interface PipelineOverviewProps {
  countByStatus: Partial<Record<OrderStatus, number>>;
}

export function PipelineOverview({ countByStatus }: PipelineOverviewProps) {
  return (
    <Panel title="Pedidos por estado" action={<TextLink href="/pedidos">Ver pedidos</TextLink>} flush>
      <ol
        aria-label="Pedidos por estado"
        className="grid grid-cols-2 gap-px bg-line sm:grid-cols-5 [&>li:last-child]:col-span-2 sm:[&>li:last-child]:col-span-1"
      >
        {ORDER_STATUS_FLOW.map((status) => (
          <li key={status} className="bg-paper">
            <Link
              href={`/pedidos?estado=${status}`}
              className="group flex h-full flex-col gap-2 px-5 py-4 transition-colors hover:bg-muted/60"
            >
              <span className="flex items-center gap-2 text-sm text-ink-soft group-hover:text-ink">
                <span aria-hidden className={`size-1.5 rounded-full ${STATUS_DOT_CLASSES[status]}`} />
                {ORDER_STATUS_LABELS[status]}
              </span>
              <span className="text-[1.75rem] leading-none font-semibold tracking-tight text-ink tabular-nums">
                {countByStatus[status] ?? 0}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
