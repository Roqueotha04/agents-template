import type { Metadata } from "next";
import { FaqForm } from "@/components/faq/FaqForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";

export const metadata: Metadata = { title: "Nueva pregunta frecuente" };

export default function NewFaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Preguntas frecuentes"
        title="Nueva pregunta"
        description="Escribila como la haría un cliente y respondé como le contestarías por WhatsApp."
      />
      <Panel>
        <FaqForm />
      </Panel>
    </>
  );
}
