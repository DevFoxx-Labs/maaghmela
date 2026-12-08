"use client";

import { useState } from "react";
import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

type Labels = { showNumber: string; call: string; whatsapp: string; unavailable: string };

/**
 * The shop's number is not in the page HTML. It is fetched on tap from a rate-limited POST
 * endpoint, only for shops whose owner switched "Show my number" on (anti-scraping).
 * The WhatsApp link carries no visitor data.
 */
export function ShopContact({ slug, whatsapp, labels }: { slug: string; whatsapp: boolean; labels: Labels }) {
  const [state, setState] = useState<{ phone: string; whatsapp: boolean } | "loading" | "error" | null>(null);

  async function reveal() {
    setState("loading");
    try {
      const res = await fetch(`/api/v1/shops/${encodeURIComponent(slug)}/phone`, { method: "POST" });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { phone: string; whatsapp: boolean };
      if (!/^\+91[6-9]\d{9}$/.test(data.phone)) throw new Error("bad");
      setState(data);
    } catch {
      setState("error");
    }
  }

  if (state && typeof state === "object") {
    const digits = state.phone.replace(/^\+/, "");
    const shown = `+91 ${state.phone.slice(3, 8)} ${state.phone.slice(8)}`;
    return (
      <div className="flex flex-wrap gap-3">
        <a href={`tel:${state.phone}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep">
          <Icon icon={Call02Icon} size={18} />
          {labels.call} {shown}
        </a>
        {state.whatsapp ? (
          <a
            href={`https://wa.me/${digits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-paper-raised px-5 text-sm font-medium text-ink hover:border-saffron-icon"
          >
            <Icon icon={WhatsappIcon} size={18} />
            {labels.whatsapp}
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={reveal}
        disabled={state === "loading"}
        aria-busy={state === "loading"}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep disabled:opacity-70"
      >
        <Icon icon={whatsapp ? WhatsappIcon : Call02Icon} size={18} />
        {labels.showNumber}
      </button>
      {state === "error" ? (
        <p role="alert" className="mt-2 text-sm text-ink-muted">
          {labels.unavailable}
        </p>
      ) : null}
    </div>
  );
}
