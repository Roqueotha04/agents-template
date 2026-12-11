import { Panel } from "@/components/ui/Panel";
import { TextLink } from "@/components/ui/TextLink";

export function AttentionSummary({ chatsNeedingHuman }: { chatsNeedingHuman: number }) {
  const hasWaitingChats = chatsNeedingHuman > 0;

  return (
    <Panel title="Atención" action={<TextLink href="/chats">Ir al inbox</TextLink>}>
      <p className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={`size-2 rounded-full ${hasWaitingChats ? "bg-brand motion-safe:animate-pulse" : "bg-leaf"}`}
        />
        <span className="text-2xl font-semibold tracking-tight text-ink tabular-nums">{chatsNeedingHuman}</span>
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        {hasWaitingChats ? "chats esperan a una persona." : "El bot viene resolviendo todo solo."}
      </p>
    </Panel>
  );
}
