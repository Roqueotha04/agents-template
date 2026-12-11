import type { Actor } from "@/lib/orders/actor";

export const AGENT_MODEL = "claude-sonnet-5-5";

export const AGENT_MAX_TOKENS = 4000;

export const AGENT_EFFORT = "low";

export const AGENT_MAX_ITERATIONS = 8;

export const AGENT_MAX_ROUNDS_PER_TRIGGER = 3;

export const AGENT_BETAS = ["server-side-fallback-2026-07-01"];

export const AGENT_ACTOR: Actor = { type: "chatbot", name: "Agente WhatsApp" };

export const AGENT_FALLBACK_REPLY =
  "Uy, se me complicó responder ahora. Ya le aviso al equipo y te escriben por acá 🙌";

export const LOW_STOCK_THRESHOLD = 50;

export const RECENT_ORDERS_LIMIT = 3;

export const ARGENTINA_TIME_ZONE = "America/Argentina/Buenos_Aires";
