import type { BetaMessageParam } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { findCustomerById } from "@/lib/customers/customer-identity";
import { findConversationForAgent, listMessagesPendingForAgent } from "@/lib/conversations/agent-inputs";
import {
  acquireAgentLock,
  appendAgentMessage,
  flagConversationNeedsHuman,
  releaseAgentLock,
  releaseAgentLockWithoutProgress,
} from "@/lib/conversations/conversation-mutations";
import type { Conversation } from "@/lib/db/schema";
import { AGENT_FALLBACK_REPLY, AGENT_MAX_ROUNDS_PER_TRIGGER } from "./agent-config";
import type { AgentContext } from "./agent-context";
import { describeAgentFailure, describeUnusableReply } from "./agent-failure";
import { buildUserTurn } from "./build-user-turn";
import { generateAgentReply, type AgentReply } from "./generate-agent-reply";

type PendingMessages = Awaited<ReturnType<typeof listMessagesPendingForAgent>>;

function latestMessageDate(messages: PendingMessages): Date {
  return messages.reduce(
    (latest, message) => (message.createdAt > latest ? message.createdAt : latest),
    messages[0].createdAt,
  );
}

function includesCustomerMessage(messages: PendingMessages): boolean {
  return messages.some((message) => message.author === "customer");
}

function readTranscript(conversation: Conversation): BetaMessageParam[] {
  return conversation.agentTranscript as BetaMessageParam[];
}

function isUsableReply(reply: AgentReply): boolean {
  return reply.text !== "" && reply.stopReason !== "refusal" && reply.stopReason !== "tool_use";
}

async function handOffWithFallback(conversationId: string, reason: string) {
  await appendAgentMessage(conversationId, AGENT_FALLBACK_REPLY);
  await flagConversationNeedsHuman(conversationId, reason);
}

async function replyToPendingMessages(conversation: Conversation, pending: PendingMessages) {
  const context: AgentContext = {
    conversationId: conversation.id,
    channel: conversation.channel,
    contactPhone: conversation.contactPhone,
    customerId: conversation.customerId,
  };
  const customer = conversation.customerId ? await findCustomerById(conversation.customerId) : null;
  const userTurn = buildUserTurn(pending, conversation.contactPhone, customer);
  const reply = await generateAgentReply(context, readTranscript(conversation), userTurn);

  if (isUsableReply(reply)) await appendAgentMessage(conversation.id, reply.text);
  await releaseAgentLock(conversation.id, reply.transcriptAppend, latestMessageDate(pending));
  if (!isUsableReply(reply)) await handOffWithFallback(conversation.id, describeUnusableReply(reply.stopReason));
}

async function runLockedRound(conversationId: string): Promise<Date | null> {
  const conversation = await findConversationForAgent(conversationId);
  if (!conversation) {
    await releaseAgentLockWithoutProgress(conversationId);
    return null;
  }

  const pending = await listMessagesPendingForAgent(conversationId, conversation.agentSyncedAt);
  if (!includesCustomerMessage(pending)) {
    await releaseAgentLockWithoutProgress(conversationId);
    return null;
  }

  try {
    await replyToPendingMessages(conversation, pending);
    return latestMessageDate(pending);
  } catch (error) {
    console.error("El agente falló al responder la conversación", conversationId, error);
    await releaseAgentLockWithoutProgress(conversationId);
    await handOffWithFallback(conversationId, describeAgentFailure(error));
    return null;
  }
}

async function runAgentRound(conversationId: string): Promise<boolean> {
  if (!(await acquireAgentLock(conversationId))) return false;
  const syncedUntil = await runLockedRound(conversationId);
  if (!syncedUntil) return false;
  const newMessages = await listMessagesPendingForAgent(conversationId, syncedUntil);
  return includesCustomerMessage(newMessages);
}

export async function runAgentTurn(conversationId: string): Promise<void> {
  for (let round = 0; round < AGENT_MAX_ROUNDS_PER_TRIGGER; round++) {
    const hasNewCustomerMessages = await runAgentRound(conversationId);
    if (!hasNewCustomerMessages) return;
  }
}
