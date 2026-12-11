import { ChevronDown } from "lucide-react";
import type { Customer } from "@/lib/db/schema";
import { CustomerSummary } from "./CustomerSummary";
import { RecentOrdersList, type RecentOrder } from "./RecentOrdersList";

interface ConversationSidebarProps {
  customer: Customer | null;
  recentOrders: readonly RecentOrder[];
}

export function ConversationSidebar({ customer, recentOrders }: ConversationSidebarProps) {
  return (
    <details open className="group surface-card overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[0.9375rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
        Cliente y pedidos
        <ChevronDown aria-hidden className="size-4 text-ink-faint transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-5 border-t border-line px-5 pt-4 pb-5">
        <CustomerSummary customer={customer} />
        {customer && (
          <section>
            <h3 className="mb-1 text-xs text-ink-faint">Pedidos recientes</h3>
            <RecentOrdersList orders={recentOrders} />
          </section>
        )}
      </div>
    </details>
  );
}
