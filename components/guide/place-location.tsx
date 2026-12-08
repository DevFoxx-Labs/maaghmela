import { Car01Icon, Location01Icon, WalkingIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { PlaceRouteMap, type RouteOption } from "@/components/map/place-route-map";
import type { RouteDirections } from "@/lib/content/place-details/types";

type Props = {
  name: string;
  nameHi: string;
  address: string;
  pinNote: string;
  dest: { lat: number; lng: number };
  /** Google Maps directions link (opens a new tab). */
  directionsHref: string;
  routes: (RouteOption & { roads: string[] })[];
  directions: RouteDirections[];
  routesBuiltOn: string;
};

/**
 * "Location and directions" block of a place page: address, the map with routes drawn from the
 * stations / bus stand / airport / Sangam, and the same routes written out step by step
 * (server-rendered, so they show without the map and are read by search engines).
 */
export function PlaceLocation({ name, nameHi, address, pinNote, dest, directionsHref, routes, directions, routesBuiltOn }: Props) {
  const written = directions
    .map((d) => ({ d, r: routes.find((r) => r.id === d.id) }))
    .filter((x): x is { d: RouteDirections; r: Props["routes"][number] } => Boolean(x.r));
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-line bg-paper-raised p-4">
        <p className="flex items-start gap-3">
          <Icon icon={Location01Icon} size={22} className="mt-0.5 shrink-0 text-saffron-icon" />
          <span>
            <strong className="block font-semibold text-ink">
              {name} <span lang="hi">({nameHi})</span>
            </strong>
            <span className="block">{address}</span>
            <span className="mt-1 block text-sm text-ink-subtle">
              <InlineText text={pinNote} />
            </span>
          </span>
        </p>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
        >
          <Icon icon={Location01Icon} size={18} />
          Directions in Google Maps
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <PlaceRouteMap name={name} dest={dest} routes={routes.map((r) => ({ id: r.id, from: r.from, profile: r.profile, km: r.km, origin: r.origin, line: r.line }))} />

      {written.length > 0 && (
        <div className="space-y-3">
          {written.map(({ d, r }) => (
            <details key={d.id} className="group rounded-xl border border-line bg-paper-raised px-4" open={d.id === written[0].d.id}>
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                <Icon icon={r.profile === "foot" ? WalkingIcon : Car01Icon} size={18} className="shrink-0 text-saffron-icon" />
                <span className="min-w-0 flex-1">
                  <span className="block">From {r.from}</span>
                  <span className="block text-sm font-normal text-ink-subtle tabular-nums">
                    {r.km} km · {d.time}
                  </span>
                </span>
              </summary>
              <ol className="list-decimal space-y-2 pb-4 pl-9 marker:font-semibold marker:text-saffron-text">
                {d.steps.map((s, i) => (
                  <li key={i} className="pl-1">
                    <InlineText text={s} />
                  </li>
                ))}
              </ol>
            </details>
          ))}
          <p className="text-sm text-ink-subtle">
            Routes and distances are worked out from OpenStreetMap road data (built {routesBuiltOn}). On snan days and
            during the Mela the police close roads and make others one-way, so follow their signs; vehicles are stopped
            well before the river and the last stretch is on foot.
          </p>
        </div>
      )}
    </div>
  );
}
