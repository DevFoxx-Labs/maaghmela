"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  BabyBottleIcon,
  CallIcon,
  Location01Icon,
  MapsLocation01Icon,
  WheelchairIcon,
  WomanIcon,
} from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { FactStamp } from "@/components/ui/fact-stamp";
import Link from "@/components/i18n/link";
import type { LatLng } from "@/lib/geo";
import { telHref } from "@/lib/content/help";
import { FACILITY_GROUP_ORDER, facilityGroups, facilityKinds, type FacilityGroup } from "@/lib/facilities/kinds";
import { filterFacilities, nearest, type AccessNeed } from "@/lib/facilities/query";
import type { FinderStrings } from "@/lib/facilities/text";
import type { Facility } from "@/lib/facilities/data";
import { istDate } from "@/lib/countdown";
import { isExpired } from "@/lib/content/sourced";


const noSubscribe = () => () => {};
/** Today's date in India (yyyy-mm-dd); stable all day, so it is a valid external-store snapshot. */
const todayInIndia = () => istDate(Date.now());

type Geo = { kind: "off" } | { kind: "finding" } | { kind: "on"; at: LatLng } | { kind: "error"; text: string };

const NEED_ICON = { wheelchair: WheelchairIcon, women: WomanIcon, baby: BabyBottleIcon } as const;

function distanceText(km: number, s: FinderStrings) {
  if (km < 1) return s.kmUnder1;
  const r = Math.round(km * 2) / 2;
  return s.kmAbout.replace("{km}", r % 1 === 0 ? r.toFixed(0) : r.toFixed(1));
}

/**
 * Mela facilities finder (WP-05) on On-Ground Essentials. Group chips, access filters and
 * "near me" (position used on the phone only). Honest empty state until the official layout.
 */
export function FacilityFinder({ facilities, lang, strings: s }: { facilities: Facility[]; lang: "en" | "hi"; strings: FinderStrings }) {
  const [group, setGroup] = useState<FacilityGroup | null>(null);
  const [needs, setNeeds] = useState<AccessNeed[]>([]);
  const [geo, setGeo] = useState<Geo>({ kind: "off" });

  // Hide items that expired since the page was built (e.g. after the Mela).
  const today = useSyncExternalStore(noSubscribe, todayInIndia, () => null);
  const live = useMemo(() => (today ? facilities.filter((f) => !isExpired(f, today)) : facilities), [facilities, today]);
  const shown = useMemo(() => {
    const list = filterFacilities(live, { groups: group ? [group] : undefined, needs });
    return geo.kind === "on" ? nearest(list, geo.at) : list.map((f) => ({ ...f, km: NaN }));
  }, [live, group, needs, geo]);

  if (live.length === 0) {
    return (
      <section aria-labelledby="ff-h" className="rounded-xl border border-dashed border-line bg-sand p-5">
        <h2 id="ff-h" className="font-serif text-xl font-bold text-ink">
          {s.emptyTitle}
        </h2>
        <p className="mt-2 text-ink">{s.emptyBody}</p>
        <p className="mt-3 text-sm font-semibold text-ink">{s.emptyWhatToDo}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {s.emptyLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center rounded-lg border border-line bg-paper-raised px-3 text-sm font-semibold text-ink hover:border-saffron-icon">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const name = (f: Facility) => (lang === "hi" ? f.nameHi : f.name);
  const kindLabel = (f: Facility) => (lang === "hi" ? facilityKinds[f.kind].labelHi : facilityKinds[f.kind].label);

  function locate() {
    if (!("geolocation" in navigator)) return setGeo({ kind: "error", text: s.locationFailed });
    setGeo({ kind: "finding" });
    navigator.geolocation.getCurrentPosition(
      (pos) => setGeo({ kind: "on", at: { lat: pos.coords.latitude, lng: pos.coords.longitude } }),
      (err) => setGeo({ kind: "error", text: err.code === err.PERMISSION_DENIED ? s.locationDenied : s.locationFailed }),
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 },
    );
  }

  const chip = (on: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
      on ? "border-forest bg-forest text-white" : "border-line bg-paper text-ink-muted hover:border-saffron-icon hover:text-ink"
    }`;

  return (
    <section aria-labelledby="ff-h" className="rounded-xl border border-line bg-paper-raised p-4 sm:p-5">
      <h2 id="ff-h" className="font-serif text-xl font-bold text-ink">
        {s.heading}
      </h2>
      <p className="mt-1 text-sm text-ink-muted">{s.intro}</p>

      <div role="group" aria-label={s.heading} className="scroll-row mt-4 flex gap-2">
        <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)} className={chip(group === null)}>
          {s.all}
        </button>
        {FACILITY_GROUP_ORDER.map((g) => (
          <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(group === g ? null : g)} className={chip(group === g)}>
            {lang === "hi" ? facilityGroups[g].labelHi : facilityGroups[g].label}
          </button>
        ))}
      </div>

      <div role="group" aria-label={Object.values(s.needs).join(", ")} className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(NEED_ICON) as AccessNeed[]).map((n) => {
          const on = needs.includes(n);
          return (
            <button
              key={n}
              type="button"
              aria-pressed={on}
              onClick={() => setNeeds(on ? needs.filter((x) => x !== n) : [...needs, n])}
              className={chip(on)}
            >
              <Icon icon={NEED_ICON[n]} size={16} />
              {s.needs[n]}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={locate}
          disabled={geo.kind === "finding"}
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-forest px-5 font-semibold text-white hover:bg-forest-deep disabled:opacity-70"
        >
          <Icon icon={Location01Icon} size={18} />
          {geo.kind === "finding" ? s.finding : s.nearMe}
        </button>
        <p aria-live="polite" className="text-sm text-ink-muted">
          {geo.kind === "error" ? geo.text : geo.kind === "on" ? s.sortedNearest : ""}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="mt-4 text-sm text-ink-muted">{s.none}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {shown.slice(0, 40).map((f) => (
            <li key={f.id} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="font-semibold text-ink">{name(f)}</p>
                {Number.isFinite(f.km) && <p className="text-sm font-semibold text-saffron-text">{distanceText(f.km, s)}</p>}
              </div>
              <p className="text-sm text-ink-muted">
                {kindLabel(f)}
                {f.sector ? ` · ${s.sector} ${f.sector}` : ""}
                {f.hours ? ` · ${f.hours}` : ""}
              </p>
              {f.note && <p className="text-sm text-ink-muted">{f.note}</p>}
              <div className="mt-2 flex flex-wrap gap-2">
                {f.phone && (
                  <a href={telHref(f.phone)} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-ink hover:border-saffron-icon">
                    <Icon icon={CallIcon} size={16} />
                    {s.call} {f.phone}
                  </a>
                )}
                <Link
                  href={`/map?f=${encodeURIComponent(f.id)}#atlas`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-semibold text-ink hover:border-saffron-icon"
                >
                  <Icon icon={MapsLocation01Icon} size={16} />
                  {s.showOnMap}
                </Link>
              </div>
              <FactStamp fact={f} className="mt-2" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
