"use client";

import { useConsent } from "./consent-provider";

/** Reopens the cookie choices. Shown in the footer on every page and inside the notices. */
export function CookiePreferencesButton({
  label = "Cookie preferences",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={openPreferences} aria-haspopup="dialog" className={className}>
      {label}
    </button>
  );
}
