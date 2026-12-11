import { conversationInitial } from "./conversation-display";

export function ConversationAvatar({ displayName }: { displayName: string }) {
  return (
    <span
      aria-hidden
      className="grid size-9 shrink-0 place-items-center rounded-full bg-coral/10 text-sm font-semibold text-coral-deep"
    >
      {conversationInitial(displayName)}
    </span>
  );
}
