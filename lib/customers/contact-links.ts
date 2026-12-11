export function buildWhatsAppLink(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

export function buildInstagramLink(handle: string): string {
  return `https://instagram.com/${handle}`;
}
