import { SquareArrowUpRight02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { features } from "@/lib/site-config";
import { sisterLinkFor } from "@/lib/content/sister-sites";

/**
 * "From our sister site" card linking one guide page to a matching AstroGaon page.
 * Server Component, no JavaScript. Off unless FEATURE_SISTER_LINKS=true.
 *
 * rel="noopener" without "noreferrer": the site's Referrer-Policy (strict-origin-when-cross-origin)
 * then tells AstroGaon only our origin, so its analytics can count these visits without UTM tags.
 * Not "sponsored"/"nofollow": no money changes hands, and the link is editorial and disclosed.
 */
export function SisterSiteCard({ guidePath, lang }: { guidePath: string; lang: "en" | "hi" }) {
  if (!features.sisterLinks) return null;
  const link = sisterLinkFor(guidePath, lang);
  if (!link) return null;
  const newTab = lang === "hi" ? "(नए टैब में खुलता है)" : "(opens in a new tab)";
  return (
    <aside aria-labelledby="sister-site-h" className="mb-10 rounded-xl border border-line bg-paper-raised p-5">
      <p className="eyebrow text-saffron-text">{link.eyebrow}</p>
      <h2 id="sister-site-h" className="mt-1 font-serif text-xl leading-tight font-bold text-ink">
        {link.title}
      </h2>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{link.body}</p>
      <a
        href={link.href}
        target="_blank"
        rel="noopener"
        className="group mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg font-medium text-ink underline underline-offset-2 hover:text-saffron-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-icon"
      >
        {link.cta}
        <Icon
          icon={SquareArrowUpRight02Icon}
          size={18}
          className="shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
        />
        <span className="sr-only">{newTab}</span>
      </a>
      <p className="mt-3 text-xs text-ink-subtle">{link.disclosure}</p>
    </aside>
  );
}
