import { MessagesSquare } from "lucide-react";

export function ConversationPlaceholder() {
  return (
    <div className="grid min-h-[28rem] place-items-center rounded-card border border-dashed border-line-strong bg-paper/60 px-6 text-center">
      <div>
        <span className="mx-auto grid size-11 place-items-center rounded-full bg-muted text-ink-faint">
          <MessagesSquare aria-hidden className="size-5" />
        </span>
        <p className="mt-4 font-semibold text-ink">Elegí una conversación</p>
        <p className="mx-auto mt-1.5 max-w-xs text-sm text-ink-soft">
          Abrí un chat de la lista para leerlo, tomarlo o devolvérselo al bot.
        </p>
      </div>
    </div>
  );
}
