import type { Metadata } from "next";
import { ConversationListPanel } from "@/components/chats/ConversationListPanel";
import { ConversationPlaceholder } from "@/components/chats/ConversationPlaceholder";
import { InboxColumns } from "@/components/chats/InboxColumns";
import { InboxHeader } from "@/components/chats/InboxHeader";
import { AutoRefresh } from "@/components/ui/AutoRefresh";
import { parseConversationFilter } from "@/lib/conversations/conversation-filters";
import { listConversations } from "@/lib/conversations/conversation-queries";

export const metadata: Metadata = { title: "Chats" };

export default async function ChatsPage({ searchParams }: PageProps<"/chats">) {
  const filter = parseConversationFilter((await searchParams).filtro);
  const conversations = await listConversations(filter);

  return (
    <>
      <AutoRefresh />
      <InboxHeader />
      <InboxColumns
        mobileFocus="list"
        list={<ConversationListPanel conversations={conversations} filter={filter} />}
        detail={<ConversationPlaceholder />}
      />
    </>
  );
}
