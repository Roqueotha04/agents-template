import { LinkifiedText } from "@/components/chats/linkify";

export function AssistantMessage({ text }: { text: string }) {
  return (
    <p className="break-words whitespace-pre-line">
      <LinkifiedText text={text} />
    </p>
  );
}
