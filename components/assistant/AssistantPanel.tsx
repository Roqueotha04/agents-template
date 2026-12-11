"use client";

import { motion } from "motion/react";
import { EASE_OUT_QUINT } from "@/components/motion/easing";
import { AssistantComposer } from "./AssistantComposer";
import { AssistantPanelHeader } from "./AssistantPanelHeader";
import { AssistantThread } from "./AssistantThread";
import type { AssistantConversation } from "./useAssistantConversation";

interface AssistantPanelProps {
  conversation: AssistantConversation;
  onClose: () => void;
}

export function AssistantPanel({ conversation, onClose }: AssistantPanelProps) {
  const canReset = conversation.messages.length > 0 && !conversation.isThinking;

  return (
    <motion.section
      role="dialog"
      aria-label="Asistente de gestión"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
      className="fixed inset-0 z-40 flex origin-bottom-right flex-col bg-paper lg:inset-auto lg:right-8 lg:bottom-26 lg:h-[min(40rem,calc(100dvh-9rem))] lg:w-[25rem] lg:overflow-hidden lg:rounded-card lg:border lg:border-line lg:shadow-overlay"
    >
      <AssistantPanelHeader canReset={canReset} onReset={conversation.reset} onClose={onClose} />
      <AssistantThread conversation={conversation} />
      <AssistantComposer isThinking={conversation.isThinking} onSend={conversation.send} />
    </motion.section>
  );
}
