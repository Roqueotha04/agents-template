"use client";

import { SendHorizontal } from "lucide-react";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { ASSISTANT_MESSAGE_MAX_LENGTH } from "@/lib/assistant/assistant-config";

interface AssistantComposerProps {
  isThinking: boolean;
  onSend: (message: string) => void;
}

export function AssistantComposer({ isThinking, onSend }: AssistantComposerProps) {
  const [draft, setDraft] = useState("");
  const canSend = draft.trim().length > 0 && !isThinking;

  function submitDraft() {
    if (!canSend) return;
    onSend(draft);
    setDraft("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitDraft();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    submitDraft();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 border-t border-line bg-paper px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:pb-3"
    >
      <label htmlFor="assistant-message" className="sr-only">
        Mensaje para el asistente
      </label>
      <textarea
        id="assistant-message"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        maxLength={ASSISTANT_MESSAGE_MAX_LENGTH}
        placeholder="Escribí qué necesitás"
        className="max-h-32 min-h-10 min-w-0 flex-1 resize-none rounded-control border border-line bg-paper px-3.5 py-2 text-sm text-ink [field-sizing:content] placeholder:text-ink-faint focus:border-sky focus:outline-none"
      />
      <button
        type="submit"
        disabled={!canSend}
        aria-label="Enviar mensaje"
        className="grid size-10 shrink-0 place-items-center rounded-control bg-ink text-paper shadow-control transition-[background-color,opacity] hover:bg-ink/90 disabled:opacity-40"
      >
        <SendHorizontal aria-hidden className="size-4.5" />
      </button>
    </form>
  );
}
