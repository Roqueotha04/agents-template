import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSession } from "./session";

export const requireAdmin = cache(async () => {
  const session = await readSession();
  if (!session) redirect("/login");
  return { adminId: session.adminId, name: session.name };
});
