import { buttonClasses } from "@/components/ui/button-styles";
import { TextField } from "@/components/ui/TextField";
import type { SimulatorContact } from "./simulator-contact";

export function SimulatorContactForm({ contact }: { contact: SimulatorContact }) {
  return (
    <form method="get" action="/simulador" className="flex flex-col gap-4">
      <TextField name="telefono" label="Teléfono" defaultValue={contact.phone} inputMode="tel" required />
      <TextField name="nombre" label="Nombre en WhatsApp" defaultValue={contact.name} />
      <button type="submit" className={buttonClasses("secondary", "self-start")}>
        Cambiar contacto
      </button>
    </form>
  );
}
