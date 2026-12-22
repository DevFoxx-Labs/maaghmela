import { Alert02Icon, Clock01Icon, InformationCircleIcon, Location01Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { endOf, parseTime, startOf, type OfficialUpdate, type UpdateSeverity } from "@/lib/updates/model";
import { formatIst, updatesText, type UpdatesLang } from "@/lib/updates/text";

const SEVERITY: Record<UpdateSeverity, { chip: string; card: string; icon: typeof Alert02Icon }> = {
  urgent: { chip: "bg-maroon text-white", card: "border-2 border-maroon", icon: Alert02Icon },
  important: { chip: "border border-saffron-icon/60 bg-saffron/10 text-ink", card: "border border-saffron-icon/50", icon: Alert02Icon },
  info: { chip: "border border-line bg-sand text-ink", card: "border border-line", icon: InformationCircleIcon },
};

/**
 * One official update: severity and kind, title, text, where, from/until and the source.
 * `state` decides the time line ("Until …", "Starts …", "Ended …").
 */
export function UpdateCard({ update, lang, state }: { update: OfficialUpdate; lang: UpdatesLang; state: "live" | "upcoming" | "ended" }) {
  const t = updatesText(lang);
  const text = update[lang];
  const s = SEVERITY[update.severity];
  const issued = parseTime(update.publishedAt);
  return (
    <article
      id={update.id}
      aria-labelledby={`${update.id}-h`}
      className={`scroll-mt-24 rounded-xl bg-paper-raised p-4 ${state === "ended" ? "border border-line opacity-80" : s.card}`}
    >
      <p className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 ${state === "ended" ? "border border-line bg-sand text-ink" : s.chip}`}>
          <Icon icon={state === "ended" ? Clock01Icon : s.icon} size={14} />
          {state === "ended" ? t.endedAt : t.severity[update.severity]}
        </span>
        <span className="rounded-lg border border-line px-2 py-1 text-ink-muted">{t.kind[update.kind]}</span>
      </p>
      <h3 id={`${update.id}-h`} className="mt-2 font-serif text-xl leading-snug font-bold break-words text-ink">
        {text.title}
      </h3>
      <p className="mt-2 leading-relaxed whitespace-pre-line text-ink-muted">
        <InlineText text={text.body} />
      </p>

      <dl className="mt-3 grid gap-1.5 text-sm text-ink-muted">
        <div className="flex gap-2">
          <dt className="sr-only">{t.where}</dt>
          <Icon icon={Location01Icon} size={16} className="mt-0.5 shrink-0 text-saffron-icon" />
          <dd>{update.areas.length ? update.areas.map((a) => a[lang]).join(" · ") : t.wholeMela}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="sr-only">{t.when}</dt>
          <Icon icon={Clock01Icon} size={16} className="mt-0.5 shrink-0 text-saffron-icon" />
          <dd>
            {state === "upcoming" && (
              <>
                {t.starts} <time dateTime={update.validFrom ?? update.publishedAt}>{formatIst(startOf(update), lang)}</time> ·{" "}
              </>
            )}
            {state === "ended" ? t.endedAt : t.until} <time dateTime={update.validUntil}>{formatIst(endOf(update), lang)}</time>
          </dd>
        </div>
      </dl>

      <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 border-t border-line pt-3 text-xs text-ink-muted">
        <Icon icon={SecurityCheckIcon} size={14} className="shrink-0 text-forest dark:text-saffron-icon" />
        <span>{t.source}:</span>
        <a href={update.source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
          {update.source.label}
        </a>
        <span aria-hidden="true">·</span>
        <span>
          {t.issued} <time dateTime={update.publishedAt}>{formatIst(issued, lang)}</time>
        </span>
      </p>
    </article>
  );
}
