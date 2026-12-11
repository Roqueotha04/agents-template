import { buttonClasses } from "@/components/ui/button-styles";
import { inputClasses } from "@/components/ui/field-styles";
import { ORDER_TYPE_LABELS } from "@/lib/orders/labels";
import type { OrderFilters } from "@/lib/orders/order-filters";
import { toSelectOptions } from "@/lib/select-options";

const typeOptions = toSelectOptions(ORDER_TYPE_LABELS);

export function OrderSearchForm({ filters }: { filters: OrderFilters }) {
  return (
    <form role="search" action="/pedidos" className="flex flex-col gap-2 sm:flex-row">
      {filters.status && <input type="hidden" name="estado" value={filters.status} />}
      <label htmlFor="q" className="sr-only">
        Buscar pedido
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={filters.search}
        placeholder="Cliente, teléfono o número de pedido"
        className={`${inputClasses} sm:flex-1`}
      />
      <label htmlFor="tipo" className="sr-only">
        Tipo de pedido
      </label>
      <select id="tipo" name="tipo" defaultValue={filters.type ?? ""} className={`${inputClasses} sm:w-48`}>
        <option value="">Todos los tipos</option>
        {typeOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button type="submit" className={buttonClasses("secondary")}>
        Buscar
      </button>
    </form>
  );
}
