import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import type { Actor } from "@/lib/orders/actor";

const MINIMUM_TOKEN_LENGTH = 32;
const HOLDER_TOKEN_SEPARATOR = ":";

interface McpAccessGrant {
  holderName: string;
  tokenDigest: Buffer;
}

function digestToken(token: string): Buffer {
  return createHash("sha256").update(token).digest();
}

function parseAccessGrant(entry: string): McpAccessGrant | null {
  const separatorIndex = entry.indexOf(HOLDER_TOKEN_SEPARATOR);
  if (separatorIndex <= 0) return null;
  const holderName = entry.slice(0, separatorIndex).trim();
  const token = entry.slice(separatorIndex + 1).trim();
  if (!holderName || token.length < MINIMUM_TOKEN_LENGTH) return null;
  return { holderName, tokenDigest: digestToken(token) };
}

function readAccessGrants(): McpAccessGrant[] {
  return (process.env.MCP_ACCESS_TOKENS ?? "")
    .split(",")
    .map(parseAccessGrant)
    .filter((grant): grant is McpAccessGrant => grant !== null);
}

export function resolveMcpActor(presentedToken: string): Actor | null {
  const presentedDigest = digestToken(presentedToken);
  const grant = readAccessGrants().find(({ tokenDigest }) => timingSafeEqual(tokenDigest, presentedDigest));
  return grant ? { type: "assistant", name: grant.holderName } : null;
}
