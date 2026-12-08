"use client";

import Link from "@/components/i18n/link";
import { useSyncExternalStore } from "react";
import { Clock01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { istDate, nextEvent } from "@/lib/countdown";

type DatedSnan = { name: string; date: string; path: string };

// Re-render once a minute so "today" rolls over at midnight IST.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}
const getToday = () => istDate(Date.now());
const getServerToday = () => null; // the prerendered HTML has no "now"; the box keeps its size

/**
 * "Next main snan: X, in N days". Reads the clock only in the browser (Cache Components
 * prerenders the page), and reserves its height so nothing shifts when it fills in.
 */
export type CountdownStrings = { next: string; today: string; tomorrow: string; inDays: string; over: string };

const COUNTDOWN_EN: CountdownStrings = {
  next: "Next main snan:",
  today: "today",
  tomorrow: "tomorrow",
  inDays: "in {n} days",
  over: "This season's main snan days are over. Dates for the next Mela will appear here once announced.",
};

export function NextSnanCountdown({ days, strings: s = COUNTDOWN_EN }: { days: DatedSnan[]; strings?: CountdownStrings }) {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const next = today ? nextEvent(days, today) : null;

  let text: React.ReactNode = " ";
  if (today && next) {
    const when = next.daysLeft === 0 ? s.today : next.daysLeft === 1 ? s.tomorrow : s.inDays.replace("{n}", String(next.daysLeft));
    text = (
      <>
        {s.next}{" "}
        <Link href={next.path} className="font-semibold text-ink underline underline-offset-2">
          {next.name}
        </Link>
        , <strong className="font-semibold text-ink">{when}</strong>
      </>
    );
  } else if (today) {
    text = s.over;
  }

  return (
    <p
      aria-live="polite"
      className="flex min-h-12 items-center gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 text-ink-muted"
    >
      <Icon icon={Clock01Icon} size={22} className="shrink-0 text-saffron-icon" />
      <span>{text}</span>
    </p>
  );
}
