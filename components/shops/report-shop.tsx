"use client";

import { useId, useState } from "react";
import { Flag01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

const REASONS = {
  en: {
    wrong_place: "Wrong place or details",
    closed: "Shop is closed or gone",
    fake: "Fake shop",
    fraud: "Asked for an advance / fraud",
    offensive: "Offensive content",
    other: "Something else",
  },
  hi: {
    wrong_place: "जगह या जानकारी ग़लत है",
    closed: "दुकान बंद है या नहीं है",
    fake: "नक़ली दुकान",
    fraud: "एडवांस माँगा / धोखाधड़ी",
    offensive: "आपत्तिजनक सामग्री",
    other: "कुछ और",
  },
} as const;

const T = {
  en: { open: "Report this shop", reason: "What is wrong?", note: "More details (optional)", contact: "How can we reach you? (optional)", send: "Send report", cancel: "Cancel", thanks: "Thank you. Our team will look at it.", failed: "Could not send. Please try again later.", privacy: "We keep reports for 180 days. Don't write other people's personal details." },
  hi: { open: "इस दुकान की शिकायत करें", reason: "क्या ग़लत है?", note: "और जानकारी (वैकल्पिक)", contact: "हम आपसे कैसे संपर्क करें? (वैकल्पिक)", send: "शिकायत भेजें", cancel: "रद्द करें", thanks: "धन्यवाद। हमारी टीम इसे देखेगी।", failed: "भेजा नहीं जा सका। कृपया बाद में फिर कोशिश करें।", privacy: "हम शिकायतें 180 दिन रखते हैं। दूसरे लोगों की निजी जानकारी न लिखें।" },
} as const;

/** Inline report form (no native dialogs). Server validates, rate-limits and de-duplicates. */
export function ReportShop({ slug, lang }: { slug: string; lang: "en" | "hi" }) {
  const t = T[lang];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const contact = String(f.get("contact") ?? "").trim();
      const res = await fetch(`/api/v1/shops/${encodeURIComponent(slug)}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: f.get("reason"), note: String(f.get("note") ?? ""), ...(contact ? { contact } : {}) }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return <p role="status" className="text-sm text-ink">{t.thanks}</p>;

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted underline underline-offset-4 hover:text-ink">
        <Icon icon={Flag01Icon} size={16} />
        {t.open}
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-line bg-paper-raised p-4" aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`} className="font-medium text-ink">{t.open}</h3>
      <fieldset>
        <legend className="mb-1 text-sm text-ink">{t.reason}</legend>
        <div className="grid gap-1 sm:grid-cols-2">
          {Object.entries(REASONS[lang]).map(([value, label], i) => (
            <label key={value} className="flex min-h-11 items-center gap-2 text-sm text-ink">
              <input type="radio" name="reason" value={value} required defaultChecked={i === 0} className="size-4 accent-forest" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm text-ink">
        {t.note}
        <textarea name="note" maxLength={500} rows={3} className="mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink" />
      </label>
      <label className="block text-sm text-ink">
        {t.contact}
        <input name="contact" maxLength={120} autoComplete="off" className="mt-1 block min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink" />
      </label>
      <p className="text-xs text-ink-subtle">{t.privacy}</p>
      {status === "error" ? <p role="alert" className="text-sm text-ink">{t.failed}</p> : null}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep disabled:opacity-70">
          {t.send}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm text-ink-muted hover:text-ink">
          {t.cancel}
        </button>
      </div>
    </form>
  );
}
