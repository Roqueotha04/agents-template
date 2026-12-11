"use client";

import { Check } from "lucide-react";
import { useFormStatus } from "react-dom";

interface TaskToggleButtonProps {
  isCompleted: boolean;
  taskTitle: string;
}

export function TaskToggleButton({ isCompleted, taskTitle }: TaskToggleButtonProps) {
  const { pending } = useFormStatus();
  const showsCheck = isCompleted !== pending;

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={isCompleted ? `Marcar como pendiente: ${taskTitle}` : `Completar: ${taskTitle}`}
      className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors focus-visible:ring-3 focus-visible:ring-sky/25 focus-visible:outline-none ${
        showsCheck ? "border-leaf bg-leaf text-paper" : "border-line-strong bg-paper text-transparent hover:border-leaf hover:text-leaf"
      }`}
    >
      <Check aria-hidden className="size-3.5" strokeWidth={3} />
    </button>
  );
}
