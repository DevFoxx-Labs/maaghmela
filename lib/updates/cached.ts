/**
 * The official updates as of "now", shared by the /updates page, the urgent banner, the JSON API
 * and the Atom feeds. Cached with the `minutes` profile (see node_modules/next/dist/docs/app/
 * api-reference/functions/cacheLife.md): it is part of the prerendered page and refreshed in the
 * background at most a minute after a request, so an update that reaches `validUntil` leaves the
 * page without a deploy. A saved offline copy can still be older: the banner and the list hide or
 * mark ended items on the phone too (components/updates/until-guard.tsx).
 */
import { cacheLife } from "next/cache";
import { officialUpdates } from "../content/updates.ts";
import { selectUpdates, type UpdatesView } from "./model.ts";

export async function updatesView(): Promise<UpdatesView> {
  "use cache";
  cacheLife("minutes");
  return selectUpdates(officialUpdates, Date.now());
}
