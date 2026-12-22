import { Clock01Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons";
import { FactStamp } from "@/components/ui/fact-stamp";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { PLAN_KEYS, PLAN_UI, planSlot, snanDayPlans, type OfficialPlan } from "@/lib/content/snan-plan";
import type { SnanSlug } from "@/lib/content/edition";

/**
 * The official part of one snan-plan section (WP-06): the administration's arrangements with
 * their source, or an honest "Not yet announced". Server component, no JavaScript.
 */
export function SnanPlanOfficial({ plan, lang }: { plan: OfficialPlan; lang: "en" | "hi" }) {
  const ui = PLAN_UI[lang];
  if (plan.items.length === 0 || plan.status === "unpublished") {
    return (
      <div className="rounded-xl border border-dashed border-line bg-sand p-4">
        <p className="flex items-center gap-2 font-semibold text-ink">
          <Icon icon={Clock01Icon} size={18} className="shrink-0 text-saffron-icon" />
          {ui.notYetTitle}
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          <InlineText text={ui.notYetText} />
        </p>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-line bg-paper-raised p-4">
      <p className="flex items-center gap-2 font-semibold text-ink">
        <Icon icon={SecurityCheckIcon} size={18} className="shrink-0 text-forest dark:text-saffron-icon" />
        {ui.officialHeading}
      </p>
      <ul className="mt-2 list-disc space-y-1 ps-5 text-ink-muted">
        {plan.items.map((i) => (
          <li key={i.en}>
            <InlineText text={i[lang]} />
          </li>
        ))}
      </ul>
      <FactStamp fact={plan} className="mt-3" lang={lang} />
    </div>
  );
}

/** Slots for the five sections of one snan day, keyed `plan-<key>` (see snanPlanSections). */
export function snanPlanSlots(slug: SnanSlug, lang: "en" | "hi"): Record<string, React.ReactNode> {
  const plans = snanDayPlans[slug];
  return Object.fromEntries(PLAN_KEYS.map((k) => [planSlot(k), <SnanPlanOfficial key={k} plan={plans[k]} lang={lang} />]));
}
