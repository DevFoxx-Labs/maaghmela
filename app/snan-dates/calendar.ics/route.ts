import { buildIcs } from "@/lib/calendar";
import { melaEdition } from "@/lib/content/edition";
import { getSnanDays } from "@/lib/content/snan";
import { snanCalendarEvent } from "@/lib/snan-calendar";

/**
 * GET /snan-dates/calendar.ics — every confirmed snan day as an all-day event.
 * Static (no request data); 404 until at least one date is confirmed from the official notice.
 */
export async function GET() {
  const dated = getSnanDays().filter((d): d is typeof d & { date: string } => Boolean(d.date));
  if (dated.length === 0 || !melaEdition.checkedOn) {
    return new Response("Snan dates are not confirmed yet.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const body = buildIcs(dated.map(snanCalendarEvent), {
    calendarName: `Magh Mela ${melaEdition.year} snan dates`,
    stamp: melaEdition.checkedOn,
  });
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="magh-mela-${melaEdition.year}-snan-dates.ics"`,
    },
  });
}
