import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { format } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locales";
import { getI18n } from "@/lib/i18n/server";

function NoteBar({ text }: { text: string }) {
  return (
    <div role="note" className="border-b border-line bg-sand">
      <p className="container-mela flex items-start gap-2 py-2 text-sm text-ink">
        <Icon icon={InformationCircleIcon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
        <span>{text}</span>
      </p>
    </div>
  );
}

/** "This translation was made with machine help…" on pages that ARE translated, until reviewed. */
export async function TranslationReviewNote() {
  const { info, t } = await getI18n();
  if (info.reviewed) return null;
  return <NoteBar text={format(t.notice.reviewPending, { language: info.native })} />;
}

/**
 * Wraps a page whose content exists only in some languages (guides, places, legal…). In any
 * other language it shows a note in the visitor's language and marks the content `lang="en"`
 * (and left-to-right), so screen readers and browsers read it as English.
 */
export async function ContentInLanguages({
  available = ["en"],
  note,
  children,
}: {
  available?: readonly Locale[];
  /** Override the note text (e.g. the legal "English version applies" note). */
  note?: "legal";
  children: React.ReactNode;
}) {
  const { locale, info, t } = await getI18n();
  if (available.includes(locale)) {
    return (
      <>
        {locale !== "en" && <TranslationReviewNote />}
        {children}
      </>
    );
  }
  const text = note === "legal" ? t.notice.legalUntranslated : format(t.notice.untranslated, { language: info.native });
  return (
    <>
      <NoteBar text={text} />
      <div lang="en" dir="ltr">
        {children}
      </div>
    </>
  );
}
