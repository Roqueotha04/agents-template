"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { findAdminByEmail } from "@/lib/auth/admin-queries";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, deleteSession } from "@/lib/auth/session";
import { toFieldErrors, type FormState } from "@/lib/form-state";

const loginSchema = z.object({
  email: z.email({ error: "Ingresá un email válido" }).trim().toLowerCase(),
  password: z.string().min(1, { error: "Ingresá tu contraseña" }),
});

const INVALID_CREDENTIALS: FormState = { message: "El email o la contraseña no coinciden." };

export async function login(_previousState: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return toFieldErrors(parsed.error);

  const admin = await findAdminByEmail(parsed.data.email);
  if (!admin) return INVALID_CREDENTIALS;

  const passwordMatches = await verifyPassword(parsed.data.password, admin.passwordHash);
  if (!passwordMatches) return INVALID_CREDENTIALS;

  await createSession(admin.id, admin.name);
  redirect("/espacios");
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/login");
}
