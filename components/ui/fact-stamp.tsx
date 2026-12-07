import { CheckmarkBadge01Icon, Clock01Icon, InformationCircleIcon, SecurityCheckIcon } from "@hugeicons/core-free-icons";
import { formatLongDate } from "@/components/guide/guide-article";
import { Icon } from "@/components/ui/icon";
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
export function FactStamp({ fact, className = "" }: { fact: Sourced; className?: string }) {
  const f = freshness(fact);
  const tone = TONE[f.tone];
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ink-muted ${className}`}>
      <Icon icon={tone.icon} size={14} className={`shrink-0 ${tone.className}`} />
      <span>{f.label}</span>
      {f.checkedOn && (
        <time dateTime={f.checkedOn}>{formatLongDate(f.checkedOn)}</time>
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
