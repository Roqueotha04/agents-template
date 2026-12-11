"use client";

import { Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";

export function DeleteTaskButton({ taskTitle }: { taskTitle: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Borrar: ${taskTitle}`}
      className="grid size-8 shrink-0 place-items-center rounded-control text-ink-faint transition-colors hover:bg-brand/6 hover:text-brand-deep focus-visible:ring-3 focus-visible:ring-sky/25 focus-visible:outline-none disabled:opacity-50"
    >
      <Trash2 aria-hidden className="size-4" />
    </button>
  );
}
