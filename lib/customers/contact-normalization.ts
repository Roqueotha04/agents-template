export function normalizePhone(phone: string): string {
  return `+${phone.replace(/\D/g, "")}`;
}

export function normalizeInstagramHandle(handle: string): string {
  return handle.trim().replace(/^@/, "").toLowerCase();
}

export function normalizeDni(dni: string): string {
  return dni.replace(/\D/g, "");
}

export function isValidDni(dni: string): boolean {
  return /^\d{7,8}$/.test(normalizeDni(dni));
}
