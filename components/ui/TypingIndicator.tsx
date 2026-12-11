const DOT_DELAYS = ["0ms", "150ms", "300ms"] as const;

export function TypingIndicator({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className="sr-only">{label}</span>
      {DOT_DELAYS.map((delay) => (
        <span
          key={delay}
          aria-hidden
          style={{ animationDelay: delay }}
          className="size-1.5 rounded-full bg-ink-faint animate-typing-dot"
        />
      ))}
    </span>
  );
}
