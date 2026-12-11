import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildConversationListHref } from "@/components/chats/chat-hrefs";
import { ConversationDetail } from "@/components/chats/ConversationDetail";
import { ConversationListPanel } from "@/components/chats/ConversationListPanel";
import { InboxColumns } from "@/components/chats/InboxColumns";
import { InboxHeader } from "@/components/chats/InboxHeader";
import { AutoRefresh } from "@/components/ui/AutoRefresh";
import { parseConversationFilter } from "@/lib/conversations/conversation-filters";
import { findConversationDetail, listConversations } from "@/lib/conversations/conversation-queries";
import { isUuid } from "@/lib/uuid";

export const maxDuration = 300;

export const metadata: Metadata = { title: "Chat" };

export default async function ChatDetailPage({ params, searchParams }: PageProps<"/chats/[id]">) {
  const [{ id }, { filtro }] = await Promise.all([params, searchParams]);
  const filter = parseConversationFilter(filtro);
  const [detail, conversations] = await Promise.all([
    isUuid(id) ? findConversationDetail(id) : null,
    listConversations(filter),
  ]);
  if (!detail) notFound();

  return (
    <>
      <AutoRefresh />
      <div className="hidden lg:block">
        <InboxHeader />
      </div>
      <InboxColumns
        mobileFocus="detail"
        list={
          <ConversationListPanel
            conversations={conversations}
            filter={filter}
            selectedConversationId={detail.conversation.id}
          />
        }
        detail={
          <ConversationDetail
            conversation={detail.conversation}
            customer={detail.customer}
            messages={detail.messages}
            recentOrders={detail.recentOrders}
            backHref={buildConversationListHref(filter)}
          />
        }
      />
    </>
  );
}
