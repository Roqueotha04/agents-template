import type { Metadata } from "next";
import { FaqCategoryFilter } from "@/components/faq/FaqCategoryFilter";
import { FaqList } from "@/components/faq/FaqList";
import { FaqSearchPreview } from "@/components/faq/FaqSearchPreview";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { buildFaqFilterHref, parseFaqFilters } from "@/lib/faq/faq-filters";
import { listFaqEntries } from "@/lib/faq/faq-queries";
import { searchFaq } from "@/lib/faq/faq-search";

export const metadata: Metadata = { title: "Preguntas frecuentes" };

const NEW_FAQ_PATH = "/agente/faq/nuevo";

export default async function FaqPage({ searchParams }: PageProps<"/agente/faq">) {
  const filters = parseFaqFilters(await searchParams);
  const [entries, testResults] = await Promise.all([
    listFaqEntries(filters.category),
    filters.testQuery ? searchFaq(filters.testQuery) : [],
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Agente IA"
        title="Preguntas frecuentes"
        description="El bot de WhatsApp e Instagram responde con estas respuestas. Si no encuentra ninguna que sirva, deriva la charla a una persona."
        actions={<LinkButton href={NEW_FAQ_PATH}>Agregar pregunta</LinkButton>}
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <Panel title="Probá al agente" className="lg:sticky lg:top-6 lg:order-last">
          <FaqSearchPreview filters={filters} results={testResults} />
        </Panel>
        <div className="flex flex-col gap-5">
          <FaqCategoryFilter filters={filters} />
          {entries.length > 0 ? (
            <FaqList entries={entries} />
          ) : (
            <EmptyState
              title={filters.category ? "No hay preguntas en esta categoría" : "Todavía no hay preguntas"}
              description={
                filters.category
                  ? "Agregá una o mirá las de otra categoría."
                  : "Cargá las dudas que más te hacen los clientes y el agente empieza a responderlas solo."
              }
              action={
                filters.category ? (
                  <LinkButton href={buildFaqFilterHref({ ...filters, category: undefined })} variant="secondary">
                    Ver todas las preguntas
                  </LinkButton>
                ) : (
                  <LinkButton href={NEW_FAQ_PATH}>Agregar pregunta</LinkButton>
                )
              }
            />
          )}
        </div>
      </div>
    </>
  );
}
