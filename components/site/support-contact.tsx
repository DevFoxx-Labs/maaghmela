import Link from "@/components/i18n/link";
import { CallIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { formatIndianPhone, supportContact, whatsappUrl } from "@/lib/support";

type Props = { variant?: "panel" | "footer" };

/**
 * Call / WhatsApp buttons for visitor help. Renders nothing until SUPPORT_PHONE or
 * SUPPORT_WHATSAPP is set (feature fails closed). Emergencies always point to 112 first.
 */
export function SupportContact({ variant = "panel" }: Props) {
  const c = supportContact();
  if (!c) return null;

  if (variant === "footer") {
    return (
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {c.phone && (
          <a href={`tel:${c.phone}`} className="inline-flex min-h-9 items-center gap-1.5 text-sm hover:text-white hover:underline">
            <Icon icon={CallIcon} size={16} />
            {formatIndianPhone(c.phone)}
          </a>
        )}
        {c.whatsapp && (
          <a
            href={whatsappUrl(c.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 text-sm hover:text-white hover:underline"
          >
            <Icon icon={WhatsappIcon} size={16} />
            WhatsApp us
          </a>
        )}
        {c.hours && <span className="text-xs">({c.hours})</span>}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-paper-raised p-5">
      <p className="font-serif text-xl font-bold text-ink">Need help planning your visit?</p>
      <p className="mt-1 text-sm text-ink-muted">
        Call or message our team{c.hours ? ` (${c.hours})` : ""}. In an emergency, call{" "}
        <a href="tel:112" className="font-semibold text-ink underline underline-offset-2">
          112
        </a>{" "}
        first.{" "}
        <Link href="/legal/privacy#data-we-process" className="underline underline-offset-2">
          How we handle your messages
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {c.phone && (
          <a
            href={`tel:${c.phone}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
          >
            <Icon icon={CallIcon} size={18} />
            Call {formatIndianPhone(c.phone)}
          </a>
        )}
        {c.whatsapp && (
          <a
            href={whatsappUrl(c.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/70 px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
          >
            <Icon icon={WhatsappIcon} size={18} />
            WhatsApp us
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        )}
      </div>
    </div>
  );
}
