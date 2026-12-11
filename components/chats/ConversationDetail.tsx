import type { Conversation, ConversationMessage, Customer } from "@/lib/db/schema";
import { ConversationComposerArea } from "./ConversationComposerArea";
import { conversationDisplayName } from "./conversation-display";
import { ConversationHeader } from "./ConversationHeader";
import { ConversationSidebar } from "./ConversationSidebar";
import { MarkConversationRead } from "./MarkConversationRead";
import { MessageThread } from "./MessageThread";
import type { RecentOrder } from "./RecentOrdersList";

interface ConversationDetailProps {
  conversation: Conversation;
  customer: Customer | null;
  messages: readonly ConversationMessage[];
  recentOrders: readonly RecentOrder[];
  backHref: string;
}

export function ConversationDetail({ conversation, customer, messages, recentOrders, backHref }: ConversationDetailProps) {
  const displayName = conversationDisplayName({ ...conversation, customerName: customer?.name });

  return (
    <div className="flex flex-col gap-4 2xl:grid 2xl:grid-cols-[minmax(0,1fr)_17rem] 2xl:items-start">
      <MarkConversationRead conversationId={conversation.id} unreadCount={conversation.unreadCount} />
      <section className="surface-card flex flex-col overflow-hidden">
        <ConversationHeader conversation={conversation} displayName={displayName} backHref={backHref} />
        <MessageThread messages={messages} />
        <ConversationComposerArea conversationId={conversation.id} mode={conversation.mode} />
      </section>
      <ConversationSidebar customer={customer} recentOrders={recentOrders} />
    </div>
  );
}
