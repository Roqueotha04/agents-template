const ARGENTINA_TIME_ZONE = "America/Argentina/Buenos_Aires";

const timeFormatter = new Intl.DateTimeFormat("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: ARGENTINA_TIME_ZONE,
});

const shortDateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "short",
  timeZone: ARGENTINA_TIME_ZONE,
});

const calendarDayFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: ARGENTINA_TIME_ZONE });

function isToday(date: Date): boolean {
  return calendarDayFormatter.format(date) === calendarDayFormatter.format(new Date());
}

export function formatConversationTime(date: Date): string {
  return isToday(date) ? timeFormatter.format(date) : shortDateFormatter.format(date);
}

export function formatMessageTime(date: Date): string {
  const time = timeFormatter.format(date);
  return isToday(date) ? time : `${shortDateFormatter.format(date)} ${time}`;
}
