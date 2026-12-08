"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/i18n/link";
import { api } from "@/lib/shops/client-api";
import { vendorText } from "@/lib/shops/vendor-labels";

type Step = "phone" | "code" | "signup" | "totp";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink";
const primary = "inline-flex min-h-11 items-center justify-center rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep disabled:opacity-60";

/**
 * Shop-owner sign-in: mobile → SMS code → (new number) Vendor Terms consent → account.
 * Staff continue to an authenticator (TOTP) step. Every rule is enforced on the server;
 * the tick boxes here are unticked by default and also checked by the API.
 */
export function VendorSignIn({ lang, startAtTotp = false }: { lang: "en" | "hi"; startAtTotp?: boolean }) {
  const t = vendorText[lang];
  const router = useRouter();
  const [step, setStep] = useState<Step>(startAtTotp ? "totp" : "phone");
  const [phone, setPhone] = useState("");
  const [signupToken, setSignupToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run<T>(fn: () => Promise<{ ok: boolean; status: number; data?: T; message?: string }>, onOk: (d: T) => void) {
    setBusy(true);
    setError("");
    const r = await fn();
    setBusy(false);
    if (r.ok) onOk(r.data as T);
    else setError(r.status === 503 ? t.unavailable : r.message || t.error);
  }

  function sendCode(e: React.FormEvent) {
    e.preventDefault();
    run(() => api<{ status: string }>("/api/v1/auth/otp/request", { body: { phone } }), () => setStep("code"));
  }

  function verify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code") ?? "");
    run(
      () => api<{ status: string; signupToken?: string; mfaRequired?: boolean }>("/api/v1/auth/otp/verify", { body: { phone, code } }),
      (d) => {
        if (d.status === "needs_signup" && d.signupToken) {
          setSignupToken(d.signupToken);
          setStep("signup");
        } else if (d.mfaRequired) setStep("totp");
        else router.refresh();
      },
    );
  }

  function signup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    run(
      () =>
        api("/api/v1/auth/signup", {
          body: { signupToken, name: String(f.get("name") ?? ""), acceptTerms: f.get("acceptTerms") === "on", confirmAdult: f.get("confirmAdult") === "on" },
        }),
      () => router.refresh(),
    );
  }

  function totp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("totp") ?? "");
    run(() => api("/api/v1/auth/totp", { body: { code } }), () => router.refresh());
  }

  const [before, mid] = t.acceptTerms.split("{vendor}");
  const [middle, after] = (mid ?? "").split("{privacy}");

  return (
    <div className="max-w-md rounded-xl border border-line bg-paper-raised p-5">
      {step === "phone" && (
        <form onSubmit={sendCode} className="space-y-4">
          <label className="block text-sm font-medium text-ink">
            {t.phone}
            <input className={input} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={16}
              value={phone} onChange={(e) => setPhone(e.target.value)} aria-describedby="phone-hint" />
          </label>
          <p id="phone-hint" className="text-xs text-ink-subtle">{t.phoneHint}</p>
          <button className={primary} disabled={busy}>{t.sendCode}</button>
          <p className="text-xs text-ink-subtle">
            {t.oneTapNote.split(/(Vendor Terms|Privacy Notice|विक्रेता शर्तों|गोपनीयता सूचना)/).map((part, i) =>
              part === "Vendor Terms" || part === "विक्रेता शर्तों" ? <Link key={i} href={`${lang === "hi" ? "/hi" : ""}/legal/vendor-terms`} className="underline">{part}</Link>
              : part === "Privacy Notice" || part === "गोपनीयता सूचना" ? <Link key={i} href={`${lang === "hi" ? "/hi" : ""}/legal/privacy`} className="underline">{part}</Link>
              : part,
            )}
          </p>
        </form>
      )}

      {step === "code" && (
        <form onSubmit={verify} className="space-y-4">
          <label className="block text-sm font-medium text-ink">
            {t.code}
            <input className={input} name="code" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required autoFocus />
          </label>
          <div className="flex flex-wrap gap-3">
            <button className={primary} disabled={busy}>{t.verify}</button>
            <button type="button" className="min-h-11 px-3 text-sm text-ink-muted underline" onClick={() => setStep("phone")}>{t.changeNumber}</button>
          </div>
        </form>
      )}

      {step === "signup" && (
        <form onSubmit={signup} className="space-y-4">
          <h2 className="font-serif text-xl font-bold text-ink">{t.signupTitle}</h2>
          <label className="block text-sm font-medium text-ink">
            {t.name}
            <input className={input} name="name" autoComplete="name" required maxLength={80} />
          </label>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input type="checkbox" name="acceptTerms" required className="mt-1 size-5 shrink-0 accent-forest" />
            <span>
              {before}
              <Link href={`${lang === "hi" ? "/hi" : ""}/legal/vendor-terms`} className="underline" target="_blank">{t.vendorTerms}</Link>
              {middle}
              <Link href={`${lang === "hi" ? "/hi" : ""}/legal/privacy`} className="underline" target="_blank">{t.privacy}</Link>
              {after}
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input type="checkbox" name="confirmAdult" required className="mt-1 size-5 shrink-0 accent-forest" />
            <span>{t.adult}</span>
          </label>
          <button className={primary} disabled={busy}>{t.create}</button>
        </form>
      )}

      {step === "totp" && (
        <form onSubmit={totp} className="space-y-4">
          <h2 className="font-serif text-xl font-bold text-ink">{t.totpTitle}</h2>
          <p className="text-sm text-ink-muted">{t.totpLead}</p>
          <label className="block text-sm font-medium text-ink">
            {t.code}
            <input className={input} name="totp" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required autoFocus />
          </label>
          <button className={primary} disabled={busy}>{t.verify}</button>
        </form>
      )}

      {error ? <p role="alert" className="mt-4 text-sm text-ink">{error}</p> : null}
    </div>
  );
}
