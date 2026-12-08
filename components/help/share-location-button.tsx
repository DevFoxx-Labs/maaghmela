"use client";

import { useState } from "react";
import { Copy01Icon, Location01Icon, Message01Icon, Share08Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { locationMessage, smsHref } from "@/lib/location-message";

export type ShareLocationStrings = {
  button: string;
  finding: string;
  unsupported: string;
  denied: string;
  timeout: string;
  failed: string;
  yourMessage: string;
  copy: string;
  copied: string;
  sms: string;
  smsHint: string;
};

export const SHARE_LOCATION_EN: ShareLocationStrings = {
  button: "Share my location",
  finding: "Finding your location…",
  unsupported: "This browser can't share location. Tell your group the name of the nearest sign, ghat or sector gate.",
  denied: "Location permission was refused. You can allow it in your browser settings and try again.",
  timeout: "Finding your location took too long. Move into the open and try again.",
  failed: "Your location could not be found. Try again, or tell your group the name of the nearest sign or gate.",
  yourMessage: "Your message (send it with any app):",
  copy: "Copy message",
  copied: "Copied",
  sms: "Send by SMS",
  smsHint: "SMS works when there is no mobile data.",
};

export const SHARE_LOCATION_HI: ShareLocationStrings = {
  button: "मेरी जगह भेजें",
  finding: "आपकी जगह ढूँढी जा रही है…",
  unsupported: "यह ब्राउज़र जगह नहीं भेज सकता। अपने समूह को नज़दीकी बोर्ड, घाट या सेक्टर गेट का नाम बताएँ।",
  denied: "जगह की अनुमति नहीं दी गई। ब्राउज़र की सेटिंग में अनुमति देकर फिर कोशिश करें।",
  timeout: "जगह ढूँढने में बहुत समय लगा। खुली जगह में जाकर फिर कोशिश करें।",
  failed: "आपकी जगह नहीं मिल सकी। फिर कोशिश करें, या समूह को नज़दीकी बोर्ड या गेट का नाम बताएँ।",
  yourMessage: "आपका संदेश (किसी भी ऐप से भेजें):",
  copy: "संदेश कॉपी करें",
  copied: "कॉपी हो गया",
  sms: "SMS से भेजें",
  smsHint: "मोबाइल डेटा न होने पर भी SMS चला जाता है।",
};

type State =
  | { kind: "idle" }
  | { kind: "locating" }
  | { kind: "ready"; message: string; copied: boolean }
  | { kind: "error"; text: string };

/**
 * Gets the position only after a tap, builds the message on the device and hands it to the
 * phone's share sheet, an SMS (works without mobile data; WP-02) or the clipboard.
 * Nothing is sent to our server or stored. Needs `geolocation=(self)` (next.config.ts).
 */
export function ShareLocationButton({ strings = SHARE_LOCATION_EN }: { strings?: ShareLocationStrings }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  function locate() {
    if (!("geolocation" in navigator)) {
      setState({ kind: "error", text: strings.unsupported });
      return;
    }
    setState({ kind: "locating" });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const message = locationMessage(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy);
        if (navigator.share) {
          try {
            await navigator.share({ text: message });
            setState({ kind: "ready", message, copied: false });
            return;
          } catch {
            // Share sheet closed or unavailable: fall through and show the message.
          }
        }
        setState({ kind: "ready", message, copied: false });
      },
      (err) => {
        const text =
          err.code === err.PERMISSION_DENIED ? strings.denied : err.code === err.TIMEOUT ? strings.timeout : strings.failed;
        setState({ kind: "error", text });
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 30_000 },
    );
  }

  async function copy(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setState({ kind: "ready", message, copied: true });
    } catch {
      setState({ kind: "ready", message, copied: false });
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={locate}
        disabled={state.kind === "locating"}
        className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-forest px-6 font-medium text-white hover:bg-forest-deep disabled:opacity-60"
      >
        <Icon icon={state.kind === "ready" ? Share08Icon : Location01Icon} size={20} />
        {state.kind === "locating" ? strings.finding : strings.button}
      </button>

      <div aria-live="polite" className="text-sm">
        {state.kind === "error" && <p className="text-ink">{state.text}</p>}
        {state.kind === "ready" && (
          <div className="rounded-xl border border-line bg-paper-raised p-4">
            <p className="mb-2 font-medium text-ink">{strings.yourMessage}</p>
            <p className="break-all text-ink-muted">{state.message}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={smsHref(state.message)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-4 font-medium text-white hover:bg-forest-deep"
              >
                <Icon icon={Message01Icon} size={18} />
                {strings.sms}
              </a>
              <button
                type="button"
                onClick={() => copy(state.message)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper"
              >
                <Icon icon={Copy01Icon} size={18} />
                {state.copied ? strings.copied : strings.copy}
              </button>
            </div>
            <p className="mt-2 text-xs text-ink-subtle">{strings.smsHint}</p>
          </div>
        )}
      </div>
    </div>
  );
}
