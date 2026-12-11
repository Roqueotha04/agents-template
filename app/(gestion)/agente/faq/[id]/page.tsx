import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteFaqButton } from "@/components/faq/DeleteFaqButton";
import { FaqForm } from "@/components/faq/FaqForm";
import { FaqStatusBadge } from "@/components/faq/FaqStatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { findFaqEntryById } from "@/lib/faq/faq-queries";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Editar pregunta frecuente" };

export default async function EditFaqPage({ params }: PageProps<"/agente/faq/[id]">) {
  const { id } = await params;
  const faqEntry = isUuid(id) ? await findFaqEntryById(id) : null;
  if (!faqEntry) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Preguntas frecuentes"
        title="Editar pregunta"
        actions={<FaqStatusBadge isActive={faqEntry.isActive} />}
      />
      <Panel>
        <FaqForm faqEntry={faqEntry} />
      </Panel>
      <Panel title="Borrar" className="mt-6">
        <DeleteFaqButton faqId={faqEntry.id} />
      </Panel>
    </>
  );
}
