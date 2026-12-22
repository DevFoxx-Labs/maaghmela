import { Alert02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import { UPDATES_PATH } from "@/lib/content/updates";
import { updatesView } from "@/lib/updates/cached";
import { endOf } from "@/lib/updates/model";
import { updatesText, type UpdatesLang } from "@/lib/updates/text";
import { UntilGuard } from "./until-guard";

/**
 * The newest URGENT official update that is in force, at the top of the Help, Map and snan
 * pages (WP-07). Nothing at all when there is none. Screen readers announce it (role="alert",
 * N-6). Server-rendered into the page, so it causes no layout shift; on an older saved copy the
 * phone hides it once it has ended.
 */
export async function UrgentBanner({ lang, className = "" }: { lang: UpdatesLang; className?: string }) {
  const { banner } = await updatesView();
  if (!banner) return null;
  const t = updatesText(lang);
  const text = banner[lang];
  return (
    <UntilGuard until={endOf(banner)}>
      <div role="alert" lang={lang === "hi" ? "hi" : "en"} className={`rounded-xl bg-maroon p-4 text-white ${className}`}>
        <div className="flex gap-3">
          <Icon icon={Alert02Icon} size={22} className="mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wide uppercase opacity-90">
              {t.bannerLabel} · {banner.source.label}
            </p>
            <p className="mt-1 font-serif text-lg leading-snug font-bold break-words">{text.title}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <Link href={`${UPDATES_PATH}#${banner.id}`} className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-2">
                {t.bannerMore}
                <Icon icon={ArrowRight01Icon} size={16} className="rtl:rotate-180" />
              </Link>
              <Link href={UPDATES_PATH} className="inline-flex min-h-11 items-center underline underline-offset-2 opacity-90">
                {t.bannerAll}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </UntilGuard>
  );
}
