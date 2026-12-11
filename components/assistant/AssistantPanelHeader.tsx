import { RotateCcw, Sparkles, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";

interface AssistantPanelHeaderProps {
  canReset: boolean;
  onReset: () => void;
  onClose: () => void;
}

export function AssistantPanelHeader({ canReset, onReset, onClose }: AssistantPanelHeaderProps) {
  return (
    <header className="flex items-center gap-3 border-b border-line px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3 lg:pt-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-deep">
        <Sparkles aria-hidden className="size-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-semibold tracking-tight text-ink">Asistente de gestión</h2>
        <p className="text-xs text-ink-faint">Productos y stock</p>
      </div>
      <button
        type="button"
        onClick={onReset}
        disabled={!canReset}
        aria-label="Empezar una conversación nueva"
        title="Conversación nueva"
        className={buttonClasses("ghost", "size-9 px-0")}
      >
        <RotateCcw aria-hidden />
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar asistente"
        className={buttonClasses("ghost", "size-9 px-0")}
      >
        <X aria-hidden />
      </button>
    </header>
  );
}
