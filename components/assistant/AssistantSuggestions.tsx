const SUGGESTED_PROMPTS = [
  "¿Qué productos tienen stock bajo?",
  "Mostrame el catálogo con precios",
  "Quiero reponer stock de un producto",
] as const;

export function AssistantSuggestions({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="flex h-full flex-col justify-end gap-3">
      <p className="text-sm text-ink-soft">
        Consultá el catálogo, ajustá stock o cambiá precios. Antes de modificar algo te voy a pedir confirmación.
      </p>
      <ul className="flex flex-col items-start gap-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <li key={prompt}>
            <button
              type="button"
              onClick={() => onPick(prompt)}
              className="rounded-full border border-line-strong bg-paper px-3.5 py-1.5 text-left text-sm text-ink shadow-control transition-colors hover:bg-muted"
            >
              {prompt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
