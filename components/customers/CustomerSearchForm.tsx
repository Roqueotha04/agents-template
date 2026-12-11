import { buttonClasses } from "@/components/ui/button-styles";
import { inputClasses } from "@/components/ui/field-styles";

export function CustomerSearchForm({ searchTerm }: { searchTerm?: string }) {
  return (
    <form role="search" action="/clientes" className="mb-5 flex gap-2">
      <label htmlFor="q" className="sr-only">
        Buscar cliente
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={searchTerm}
        placeholder="Nombre, teléfono, Instagram o ciudad"
        className={`${inputClasses} flex-1`}
      />
      <button type="submit" className={buttonClasses("secondary")}>
        Buscar
      </button>
    </form>
  );
}
