import { ORDER_CODE_PREFIX } from "@/lib/brand";

const currencyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Argentina/Buenos_Aires",
});

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "short",
  timeZone: "America/Argentina/Buenos_Aires",
});

const longDateFormatter = new Intl.DateTimeFormat("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "America/Argentina/Buenos_Aires",
});

export function formatLongDate(date: Date): string {
  return longDateFormatter.format(date);
}

export function formatCurrency(cents: number): string {
  return currencyFormatter.format(cents / 100);
}

export function formatDateTime(date: Date): string {
  return dateTimeFormatter.format(date);
}

export function formatShortDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatOrderCode(orderNumber: number): string {
  return `${ORDER_CODE_PREFIX}-${String(orderNumber).padStart(4, "0")}`;
}

export function centsToPesos(cents: number): number {
  return cents / 100;
}

export function pesosToCents(pesos: number): number {
  return Math.round(pesos * 100);
}
