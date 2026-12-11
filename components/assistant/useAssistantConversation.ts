"use client";

import { useState, useTransition } from "react";
import { askAssistant } from "@/actions/assistant";
import type { AssistantTranscript } from "@/lib/assistant/assistant-transcript";

export type AssistantMessageAuthor = "admin" | "assistant";

export interface AssistantChatMessage {
  id: string;
  author: AssistantMessageAuthor;
  text: string;
}

function createChatMessage(author: AssistantMessageAuthor, text: string): AssistantChatMessage {
  return { id: crypto.randomUUID(), author, text };
}

export function useAssistantConversation() {
  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [transcript, setTranscript] = useState<AssistantTranscript>([]);
  const [problem, setProblem] = useState<string | null>(null);
  const [isThinking, startThinking] = useTransition();

  function send(text: string) {
    const message = text.trim();
    if (!message || isThinking) return;
    setProblem(null);
    setMessages((previous) => [...previous, createChatMessage("admin", message)]);

    startThinking(async () => {
      const reply = await askAssistant(transcript, message);
      if (!reply.ok) {
        setProblem(reply.problem);
        return;
      }
      setTranscript(reply.transcript);
      setMessages((previous) => [...previous, createChatMessage("assistant", reply.text)]);
    });
  }

  function reset() {
    setMessages([]);
    setTranscript([]);
    setProblem(null);
  }

  return { messages, problem, isThinking, send, reset };
}

export type AssistantConversation = ReturnType<typeof useAssistantConversation>;
