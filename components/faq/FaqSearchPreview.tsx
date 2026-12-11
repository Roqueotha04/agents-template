import { buttonClasses } from "@/components/ui/button-styles";
import { inputClasses } from "@/components/ui/field-styles";
import { Notice } from "@/components/ui/Notice";
import type { FaqCategory } from "@/lib/db/schema";
import { FAQ_LIST_PATH, type FaqFilters } from "@/lib/faq/faq-filters";
import { FAQ_CATEGORY_LABELS } from "@/lib/faq/faq-labels";
import type { FaqSearchResult } from "@/lib/faq/faq-search";

interface FaqSearchPreviewProps {
  filters: FaqFilters;
  results: readonly FaqSearchResult[];
}

function FaqSearchResults({ results }: { results: readonly FaqSearchResult[] }) {
  if (results.length === 0) {
    return (
      <Notice tone="danger">No encontró nada: el agente va a derivar a una persona.</Notice>
    );
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-ink">Esto encontraría el agente</p>
      <ol className="flex flex-col gap-2">
        {results.map((result, position) => (
          <li key={result.id} className="rounded-control border border-line bg-muted/50 px-4 py-3">
            <p className="text-xs text-ink-faint">
              {position === 0 ? "Mejor coincidencia" : `Opción ${position + 1}`} ·{" "}
              {FAQ_CATEGORY_LABELS[result.category as FaqCategory]}
            </p>
            <p className="mt-1 font-medium text-ink">{result.question}</p>
            <p className="mt-0.5 text-sm text-ink-soft">{result.answer}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FaqSearchPreview({ filters, results }: FaqSearchPreviewProps) {
  return (
    <div className="flex flex-col gap-4">
      <form role="search" action={FAQ_LIST_PATH} className="flex flex-col gap-2">
        {filters.category && <input type="hidden" name="categoria" value={filters.category} />}
        <label htmlFor="probar" className="text-sm text-ink-soft">
          Escribí lo que preguntaría un cliente y mirá qué respuesta usaría el agente.
        </label>
        <div className="flex gap-2">
          <input
            id="probar"
            name="probar"
            type="search"
            maxLength={200}
            defaultValue={filters.testQuery}
            placeholder="¿Mandan a Córdoba?"
            className={`${inputClasses} min-w-0 flex-1`}
          />
          <button type="submit" className={buttonClasses("secondary", "shrink-0")}>
            Probar
          </button>
        </div>
      </form>
      {filters.testQuery && <FaqSearchResults results={results} />}
    </div>
  );
}
