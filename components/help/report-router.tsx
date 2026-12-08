import {
  Alert02Icon,
  BloodBagIcon,
  CallIcon,
  LinkSquare02Icon,
  MoneySecurityIcon,
  PoliceBadgeIcon,
  SmartPhone01Icon,
  Train01Icon,
  TentIcon,
  UserSearch01Icon,
  WomanIcon,
  ArrowDown01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import { FactStamp } from "@/components/ui/fact-stamp";
import { reportChannels, telHref, type ReportAction, type ReportChannel } from "@/lib/content/help";
import { helpUiText, reportChannelTextHi, type HelpUiLang } from "@/lib/content/hi/help-ui";
import { format } from "@/lib/i18n/format";

const ICONS: Record<ReportChannel["icon"], typeof CallIcon> = {
  danger: Alert02Icon,
  lost: UserSearch01Icon,
  woman: WomanIcon,
  camp: TentIcon,
  fraud: MoneySecurityIcon,
  phone: SmartPhone01Icon,
  train: Train01Icon,
  blood: BloodBagIcon,
  suspicious: PoliceBadgeIcon,
};

const ACTION =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-semibold text-ink hover:border-saffron-icon";

function Action({ action, newTab }: { action: ReportAction; newTab: string }) {
  if (action.kind === "call") {
    return (
      <a href={telHref(action.number)} className={ACTION}>
        <Icon icon={CallIcon} size={16} className="text-saffron-icon" />
        {action.label}
      </a>
    );
  }
  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={ACTION}>
        <Icon icon={ArrowRight01Icon} size={16} className="text-saffron-icon" />
        {action.label}
      </Link>
    );
  }
  if (action.href.startsWith("#")) {
    return (
      <a href={action.href} className={ACTION}>
        <Icon icon={ArrowDown01Icon} size={16} className="text-saffron-icon" />
        {action.label}
      </a>
    );
  }
  return (
    <a href={action.href} target="_blank" rel="noopener noreferrer" className={ACTION}>
      <Icon icon={LinkSquare02Icon} size={16} className="text-saffron-icon" />
      {action.label}
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

/**
 * "Who to call, where to report" (problem-solution-map N-1): one card per situation, each
 * pointing to the official service that acts on it, with where that fact comes from.
 * Static: no input, no personal data, works offline once the page is saved.
 */
export function ReportRouter({ lang = "en" }: { lang?: HelpUiLang }) {
  const ui = helpUiText[lang];
  // Hindi words by card id; numbers, links and sources always come from reportChannels.
  const cards =
    lang === "hi"
      ? reportChannels.map((c) => {
          const hi = reportChannelTextHi[c.id];
          return {
            ...c,
            situation: hi.situation,
            advice: hi.advice,
            actions: c.actions.map((a) =>
              a.kind === "call" ? { ...a, label: format(ui.callNumber, { number: a.number }) } : { ...a, label: hi.links[a.href] ?? a.label },
            ),
          };
        })
      : reportChannels;
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {cards.map((c) => (
        <li key={c.id} id={`report-${c.id}`} className="flex flex-col gap-3 rounded-xl border border-line bg-paper-raised p-4">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-saffron-icon">
              <Icon icon={ICONS[c.icon]} size={20} />
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-lg leading-snug font-bold text-ink">{c.situation}</h3>
              <p className="mt-1 text-sm text-ink-muted">{c.advice}</p>
            </div>
          </div>
          {c.actions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {c.actions.map((a) => (
                <Action key={a.kind === "call" ? `tel-${a.number}` : a.href} action={a} newTab={ui.newTab} />
              ))}
            </div>
          )}
          <FactStamp fact={c.fact} className="mt-auto" lang={lang} />
        </li>
      ))}
    </ul>
  );
}
