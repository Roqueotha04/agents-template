"use client";

import { useActionState } from "react";
import { sendSimulatedMessageAction } from "@/actions/simulator";
import type { FormState } from "@/lib/form-state";
import type { SimulatorContact } from "./simulator-contact";
import { SimulatorSendButton } from "./SimulatorSendButton";

const initialState: FormState = {};

export function SimulatorComposer({ contact }: { contact: SimulatorContact }) {
  const [state, formAction] = useActionState(sendSimulatedMessageAction, initialState);
  const errorMessage = state.fieldErrors?.contactPhone?.[0] ?? state.fieldErrors?.body?.[0] ?? state.message;

  return (
    <form action={formAction} className="flex flex-col gap-1.5 bg-[#f0f0f0] px-3 py-2.5">
      <input type="hidden" name="contactPhone" value={contact.phone} />
      <input type="hidden" name="contactName" value={contact.name} />
      <div className="flex items-center gap-2">
        <label htmlFor="simulator-message-body" className="sr-only">
          Mensaje
        </label>
        <input
          id="simulator-message-body"
          name="body"
          type="text"
          required
          maxLength={1000}
          autoComplete="off"
          placeholder="Escribí un mensaje"
          className="h-10 min-w-0 flex-1 rounded-full border border-line bg-paper px-4 text-sm text-ink placeholder:text-ink-faint focus:border-sky focus:outline-none"
        />
        <SimulatorSendButton />
      </div>
      {errorMessage && (
        <p role="alert" className="px-2 text-xs text-brand-deep">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
