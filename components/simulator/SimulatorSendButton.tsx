"use client";

import { SendHorizontal } from "lucide-react";
import { useFormStatus } from "react-dom";

export function SimulatorSendButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Enviar mensaje"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-leaf text-paper transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      <SendHorizontal aria-hidden className="size-[1.125rem]" />
    </button>
  );
}
