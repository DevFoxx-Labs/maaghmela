/**
 * Calendar helpers for snan days: an RFC 5545 .ics file and a Google Calendar link.
 * Pure functions (no clock reads), so the output is deterministic and testable.
 */

export type CalendarEvent = {
  uid: string;
  title: string;
  description: string;
  location: string;
  /** All-day event date, ISO yyyy-mm-dd. */
  date: string;
  /** Absolute URL of the page about this event. */
  url: string;
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;

function compact(iso: string): string {
  if (!ISO.test(iso)) throw new Error(`Invalid ISO date: ${iso}`);
  return iso.replaceAll("-", "");
}

/** The day after an ISO date (DTEND of an all-day event is exclusive). */
export function nextDay(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (!ISO.test(iso) || Number.isNaN(d.getTime())) throw new Error(`Invalid ISO date: ${iso}`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** RFC 5545 text escaping: backslash, semicolon, comma and newlines. */
export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 octets (RFC 5545 §3.1). */
function fold(line: string): string {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (size + n > limit) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += ch;
    size += n;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

/**
 * Builds a VCALENDAR with one all-day VEVENT per event.
 * `stamp` (ISO date) is the DTSTAMP, passed in so the file is reproducible.
 */
export function buildIcs(events: CalendarEvent[], opts: { calendarName: string; stamp: string }): string {
  const stamp = `${compact(opts.stamp)}T000000Z`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Magh Mela Prayagraj//Snan dates//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(opts.calendarName)}`,
    "X-WR-TIMEZONE:Asia/Kolkata",
  ];
  for (const e of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${e.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(e.date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(e.date))}`,
      `SUMMARY:${escapeIcsText(e.title)}`,
      `DESCRIPTION:${escapeIcsText(`${e.description}\n${e.url}`)}`,
      `LOCATION:${escapeIcsText(e.location)}`,
      `URL:${e.url}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** "Add to Google Calendar" link for an all-day event. Contains no personal data. */
export function googleCalendarUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${compact(e.date)}/${compact(nextDay(e.date))}`,
    details: `${e.description}\n${e.url}`,
    location: e.location,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
