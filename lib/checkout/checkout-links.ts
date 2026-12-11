import { randomBytes } from "node:crypto";
import { and, desc, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { checkoutLinks } from "@/lib/db/schema";
import { buildAppUrl } from "@/lib/app-url";

const CHECKOUT_LINK_TTL_HOURS = 48;
const TOKEN_BYTES = 32;

function checkoutExpiryDate(): Date {
  return new Date(Date.now() + CHECKOUT_LINK_TTL_HOURS * 60 * 60 * 1000);
}

export function checkoutUrlFor(token: string): string {
  return buildAppUrl(`/checkout/${token}`);
}

export async function createCheckoutLink(orderId: string) {
  const token = randomBytes(TOKEN_BYTES).toString("base64url");
  await getDb().insert(checkoutLinks).values({ token, orderId, expiresAt: checkoutExpiryDate() });
  return { token, url: checkoutUrlFor(token) };
}

export async function findOrCreateActiveCheckoutLink(orderId: string) {
  const [active] = await getDb()
    .select({ token: checkoutLinks.token })
    .from(checkoutLinks)
    .where(
      and(
        eq(checkoutLinks.orderId, orderId),
        isNull(checkoutLinks.usedAt),
        gt(checkoutLinks.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(checkoutLinks.createdAt))
    .limit(1);
  if (active) return { token: active.token, url: checkoutUrlFor(active.token) };
  return createCheckoutLink(orderId);
}
