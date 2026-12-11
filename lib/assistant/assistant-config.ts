import type { Actor } from "@/lib/orders/actor";

export const ASSISTANT_MODEL = "claude-opus-5-5";

export const ASSISTANT_MAX_TOKENS = 8000;

export const ASSISTANT_EFFORT = "low";

export const ASSISTANT_MAX_ITERATIONS = 10;

export const ASSISTANT_BETAS = ["server-side-fallback-2026-07-01"];

export const ASSISTANT_MESSAGE_MAX_LENGTH = 2000;

export function assistantActorFor(adminName: string): Actor {
  return { type: "assistant", name: adminName };
}
