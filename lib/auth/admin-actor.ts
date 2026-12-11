import "server-only";
import type { Actor } from "@/lib/orders/actor";
import { requireAdmin } from "./dal";

export async function requireAdminActor(): Promise<Actor> {
  const admin = await requireAdmin();
  return { type: "admin", name: admin.name };
}
