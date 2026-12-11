import { Sparkles, X } from "lucide-react";

interface AssistantBubbleButtonProps {
  isOpen: boolean;
  isThinking: boolean;
  onToggle: () => void;
}

export function AssistantBubbleButton({ isOpen, isThinking, onToggle }: AssistantBubbleButtonProps) {
  const Icon = isOpen ? X : Sparkles;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Cerrar asistente de gestión" : "Abrir asistente de gestión"}
      className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 grid size-13 place-items-center rounded-full bg-ink text-paper shadow-raised transition-[background-color,transform] hover:bg-ink/90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky lg:right-8 lg:bottom-8"
    >
      <Icon aria-hidden className="size-5.5" strokeWidth={2} />
      {isThinking && !isOpen && (
        <span aria-hidden className="absolute top-0.5 right-0.5 size-3 rounded-full border-2 border-paper bg-brand" />
      )}
    </button>
  );
}
