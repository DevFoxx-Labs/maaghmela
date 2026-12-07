import { CallIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { FactStamp } from "@/components/ui/fact-stamp";
import { melaHelplines, nationalHelplines, telHref } from "@/lib/content/help";

/** Tap-to-call helplines. Mela-specific numbers show "to be added" until the official notice gives them. */
export function HelplineList() {
  const [primary, ...rest] = [...nationalHelplines].sort((a, b) => Number(Boolean(b.primary)) - Number(Boolean(a.primary)));

  return (
    <div className="space-y-6">
      <a
        href={telHref(primary.number)}
        className="flex min-h-20 items-center gap-4 rounded-xl bg-maroon px-5 py-4 text-white hover:brightness-110"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-maroon">
          <Icon icon={CallIcon} size={24} />
        </span>
        <span className="min-w-0">
          <span className="block font-serif text-3xl leading-none font-bold">Call {primary.number}</span>
          <span className="mt-1 block text-sm text-white/90">
            {primary.label}: {primary.description}
          </span>
        </span>
      </a>

      <ul className="grid gap-3 sm:grid-cols-2">
        {rest.map((h) => (
          <li key={h.number}>
            <a
              href={telHref(h.number)}
              aria-label={`Call ${h.number}, ${h.label}`}
              className="flex h-full min-h-16 items-center gap-4 rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-saffron-icon"
            >
              <span className="w-16 shrink-0 font-serif text-xl font-bold text-ink">{h.number}</span>
              <span className="min-w-0 text-sm">
                <span className="block font-semibold text-ink">{h.label}</span>
                <span className="block text-ink-muted">{h.description}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div>
        <h3 className="mb-3 font-serif text-xl font-bold text-ink">Mela helplines</h3>
        <ul className="divide-y divide-line rounded-xl border border-line">
          {melaHelplines.map((h) => (
            <li key={h.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
              <span className="text-sm">
                <span className="block font-semibold text-ink">{h.label}</span>
                <span className="block text-ink-muted">{h.description}</span>
              </span>
              {h.number ? (
                <a href={telHref(h.number)} className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-2">
                  {h.number}
                </a>
              ) : (
                <span className="text-sm text-ink-subtle">To be added from the official Mela notice</span>
              )}
              {h.number && <FactStamp fact={h} className="basis-full" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
