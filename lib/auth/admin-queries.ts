import "server-only";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { admins } from "@/lib/db/schema";

export async function findAdminByEmail(email: string) {
  const [admin] = await getDb().select().from(admins).where(eq(admins.email, email));
  return admin ?? null;
}
