import { ArrowRight01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import type { ShopLang } from "@/lib/shops/labels";
import type { PublicShop } from "@/lib/shops/types";
import { VerificationBadge } from "./verification-badge";

export function shopPath(slug: string): string {
  return `/shops/${slug}`;
}

/** One shop in a list. All text is shop-owner text rendered as plain text (React escapes it). */
export function ShopCard({ shop, lang }: { shop: PublicShop; lang: ShopLang }) {
  const where = [shop.sector, shop.landmark].filter(Boolean).join(" · ");
  return (
    <Link
      href={shopPath(shop.slug)}
      className="group flex h-full flex-col gap-2 rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
    >
      <span className="text-xs font-medium tracking-wide text-saffron-text uppercase">
        {lang === "hi" ? shop.categoryHi : shop.categoryEn}
      </span>
      <span className="flex items-start justify-between gap-2 font-serif text-xl leading-snug font-bold text-ink">
        <span className="min-w-0 break-words">{shop.name}</span>
        <Icon icon={ArrowRight01Icon} size={20} className="mt-1 shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
      {shop.itemsText ? <span className="line-clamp-2 text-sm text-ink-muted">{shop.itemsText}</span> : null}
      {where ? (
        <span className="mt-auto flex items-start gap-1.5 pt-1 text-sm text-ink-muted">
          <Icon icon={Location01Icon} size={16} className="mt-0.5 shrink-0 text-saffron-icon" />
          <span className="min-w-0 break-words">{where}</span>
        </span>
      ) : null}
      <span>
        <VerificationBadge level={shop.verificationLevel} on={shop.verifiedOn} lang={lang} />
      </span>
    </Link>
  );
}
