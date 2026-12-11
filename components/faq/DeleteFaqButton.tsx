import { deleteFaqEntryAction } from "@/actions/faq";
import { buttonClasses } from "@/components/ui/button-styles";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function DeleteFaqButton({ faqId }: { faqId: string }) {
  return (
    <details className="group">
      <summary className={`${buttonClasses("danger")} cursor-pointer list-none group-open:mb-3 [&::-webkit-details-marker]:hidden`}>
        Borrar pregunta
      </summary>
      <form
        action={deleteFaqEntryAction.bind(null, faqId)}
        className="flex flex-col gap-3 rounded-control border border-coral/20 bg-coral/6 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-sm text-ink">
          El agente deja de usarla al instante y no se puede recuperar. Si solo querés frenarla, pausala.
        </p>
        <SubmitButton variant="danger" pendingLabel="Borrando…" className="shrink-0">
          Sí, borrar
        </SubmitButton>
      </form>
    </details>
  );
}
