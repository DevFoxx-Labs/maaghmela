import { CheckmarkBadge01Icon, Clock01Icon, InformationCircleIcon, SecurityCheckIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

/**
 * "12 January 2027". Kept here (not imported from guide-article) so FactStamp has no server-only
 * imports and works in client components too (the facility finder).
 */
function formatLongDate(iso: string, dateLocale: string): string {
  return new Intl.DateTimeFormat(dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
import { freshness, type Sourced } from "@/lib/content/sourced";

const TONE = {
  official: { icon: SecurityCheckIcon, className: "text-forest dark:text-saffron-icon" },
  verified: { icon: CheckmarkBadge01Icon, className: "text-forest dark:text-saffron-icon" },
  provisional: { icon: InformationCircleIcon, className: "text-saffron-icon" },
  pending: { icon: Clock01Icon, className: "text-ink-subtle" },
} as const;

/**
 * Small proof line under a fact (implementation plan F3): "Official source · checked 12 Jan 2027 ·
 * cybercrime.gov.in", "Provisional" or "Not yet published by the Mela administration".
 */
/** Hindi labels by tone (the English ones come from lib/content/sourced.ts). */
const HI: Record<string, string> = {
  "Checked on the ground": "मौके पर जाँचा गया",
  "Official source, checked": "आधिकारिक स्रोत, जाँचा गया",
  "Official source": "आधिकारिक स्रोत",
  Provisional: "अस्थायी",
  "Not yet published by the Mela administration": "मेला प्रशासन ने अभी प्रकाशित नहीं किया",
};

export function FactStamp({ fact, className = "", lang = "en" }: { fact: Sourced; className?: string; lang?: "en" | "hi" }) {
  const f = freshness(fact);
  const label = lang === "hi" ? (HI[f.label] ?? f.label) : f.label;
  const tone = TONE[f.tone];
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ink-muted ${className}`}>
      <Icon icon={tone.icon} size={14} className={`shrink-0 ${tone.className}`} />
      <span>{label}</span>
      {f.checkedOn && (
        <time dateTime={f.checkedOn}>{formatLongDate(f.checkedOn, lang === "hi" ? "hi-IN" : "en-IN")}</time>
      )}
      {fact.source && (
        <>
          <span aria-hidden="true">·</span>
          <a
            href={fact.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            {fact.source.label}
          </a>
        </>
      )}
    </p>
  );
}
