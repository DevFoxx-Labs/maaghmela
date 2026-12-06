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
export function NextSnanCountdown({ days }: { days: DatedSnan[] }) {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const next = today ? nextEvent(days, today) : null;

  let text: React.ReactNode = " ";
  if (today && next) {
    const when = next.daysLeft === 0 ? "today" : next.daysLeft === 1 ? "tomorrow" : `in ${next.daysLeft} days`;
    text = (
      <>
        Next main snan:{" "}
        <Link href={next.path} className="font-semibold text-ink underline underline-offset-2">
          {next.name}
        </Link>
        , <strong className="font-semibold text-ink">{when}</strong>
      </>
    );
  } else if (today) {
    text = "This season's main snan days are over. Dates for the next Mela will appear here once announced.";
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
