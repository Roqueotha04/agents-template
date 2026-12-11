import { conversationInitial } from "./conversation-display";

export function ConversationAvatar({ displayName }: { displayName: string }) {
  return (
    <span
      aria-hidden
      className="grid size-9 shrink-0 place-items-center rounded-full bg-brand/10 text-sm font-semibold text-brand-deep"
    >
      {conversationInitial(displayName)}
    </span>
  );
}
