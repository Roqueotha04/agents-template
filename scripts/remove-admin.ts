import "./load-env";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { admins } from "@/lib/db/schema";

async function removeAdmin() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) throw new Error("Indicá el email: pnpm db:remove-admin tu-email@ejemplo.com");

  const removed = await getDb()
    .delete(admins)
    .where(eq(admins.email, email))
    .returning({ email: admins.email });

  console.log(removed.length > 0 ? `Admin eliminado: ${email}` : `No existe un admin con ${email}`);
}

removeAdmin().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
