import { resetSimulatorConversationAction } from "@/actions/simulator";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function ResetSimulatorButton({ contactPhone }: { contactPhone: string }) {
  return (
    <form action={resetSimulatorConversationAction}>
      <input type="hidden" name="contactPhone" value={contactPhone} />
      <SubmitButton variant="danger" pendingLabel="Borrando…">
        Nueva conversación
      </SubmitButton>
    </form>
  );
}
