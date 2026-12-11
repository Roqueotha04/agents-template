"use client";

import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { AssistantBubbleButton } from "./AssistantBubbleButton";
import { AssistantPanel } from "./AssistantPanel";
import { useAssistantConversation } from "./useAssistantConversation";

export function AssistantLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const conversation = useAssistantConversation();

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && <AssistantPanel key="assistant-panel" conversation={conversation} onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
      <AssistantBubbleButton
        isOpen={isOpen}
        isThinking={conversation.isThinking}
        onToggle={() => setIsOpen((wasOpen) => !wasOpen)}
      />
    </>
  );
}
