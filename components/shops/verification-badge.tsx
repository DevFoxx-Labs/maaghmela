import { CheckmarkBadge01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { formatLongDate } from "@/components/guide/guide-article";
import type { ShopLang } from "@/lib/shops/labels";
import { shopLabels } from "@/lib/shops/labels";
import type { VerificationLevel } from "@/lib/shops/types";

/** Honest badge: says what was checked (plan §4). Never "official" or "approved by the Mela". */
export function VerificationBadge({ level, on, lang }: { level: VerificationLevel; on: string | null; lang: ShopLang }) {
  const t = shopLabels[lang];
  const strong = level !== "listed";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
        strong ? "border-forest/40 bg-forest/10 text-ink" : "border-line bg-sand text-ink-muted"
      }`}
    >
      <Icon icon={strong ? CheckmarkBadge01Icon : Store01Icon} size={14} className={strong ? "text-forest" : "text-ink-subtle"} />
      {t.levels[level]}
      {strong && on ? <span className="text-ink-subtle">· {formatLongDate(on, lang === "hi" ? "hi-IN" : "en-IN")}</span> : null}
    </span>
  );
}
