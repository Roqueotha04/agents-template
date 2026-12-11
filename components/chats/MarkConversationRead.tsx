"use client";

import { useEffect } from "react";
import { markConversationReadAction } from "@/actions/conversations";

interface MarkConversationReadProps {
  conversationId: string;
  unreadCount: number;
}

export function MarkConversationRead({ conversationId, unreadCount }: MarkConversationReadProps) {
  useEffect(() => {
    if (unreadCount > 0) void markConversationReadAction(conversationId);
  }, [conversationId, unreadCount]);

  return null;
}
