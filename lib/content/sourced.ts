/**
 * Sourced facts (implementation plan F3). Any fact that changes per edition or could hurt
 * someone if wrong — a helpline number, a reporting channel, a facility, a closure — carries
 * where it came from, when a person last checked it and when it stops being true.
 *
 * - `unpublished`: we know the fact will exist (e.g. the Mela control-room number) but the
 *   official source hasn't published it yet. Shown as "Not yet published". Never guessed.
 * - `provisional`: from a calculation or tradition (e.g. panchang dates), not an official notice.
 * - `official`: from an official source (`source` required).
 * - `field-verified`: seen on the ground by our team (`source` + `checkedOn` required).
 *
 * `pnpm check:content` fails when a rule below is broken or a `validUntil` date has passed,
 * so an expired fact can't stay live: the daily CI run turns red until an editor updates it.
 */
import type { Source } from "./types.ts";

export type FactStatus = "unpublished" | "provisional" | "official" | "field-verified";

export type Sourced = {
  status: FactStatus;
  /** Where the fact comes from. Required for `official` and `field-verified`. */
  source: Source | null;
  /** ISO yyyy-mm-dd: when a person last checked it against the source. Never faked. */
  checkedOn: string | null;
  /** ISO yyyy-mm-dd: last day the fact is true (e.g. the end of the Mela). */
  validUntil?: string | null;
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** True once `today` (ISO, India date) is after `validUntil`. */
export function isExpired(fact: Sourced, today: string): boolean {
  return Boolean(fact.validUntil) && today > fact.validUntil!;
}

/** Rule violations for one fact; empty when it is fine. Used by `check:content`. */
export function sourcedProblems(fact: Sourced, today: string): string[] {
  const problems: string[] = [];
  if (fact.checkedOn !== null && !ISO.test(fact.checkedOn)) problems.push(`checkedOn "${fact.checkedOn}" is not yyyy-mm-dd`);
  if (fact.checkedOn && fact.checkedOn > today) problems.push(`checkedOn ${fact.checkedOn} is in the future`);
  if (fact.validUntil != null && !ISO.test(fact.validUntil)) problems.push(`validUntil "${fact.validUntil}" is not yyyy-mm-dd`);
  if (isExpired(fact, today)) problems.push(`expired on ${fact.validUntil}: update or remove it`);
  if (fact.source && !/^https:\/\//.test(fact.source.href)) problems.push(`source "${fact.source.label}" must be an https link`);
  if ((fact.status === "official" || fact.status === "field-verified") && !fact.source) problems.push(`status "${fact.status}" needs a source`);
  if (fact.status === "field-verified" && !fact.checkedOn) problems.push(`status "field-verified" needs checkedOn`);
  if (fact.status === "unpublished" && fact.checkedOn) problems.push(`an unpublished fact can't have been checked`);
  return problems;
}

export type Freshness = { tone: "official" | "verified" | "provisional" | "pending"; label: string; checkedOn: string | null };

/** What the FactStamp shows. Dates are formatted by the component. */
export function freshness(fact: Sourced): Freshness {
  switch (fact.status) {
    case "field-verified":
      return { tone: "verified", label: "Checked on the ground", checkedOn: fact.checkedOn };
    case "official":
      return { tone: "official", label: fact.checkedOn ? "Official source, checked" : "Official source", checkedOn: fact.checkedOn };
    case "provisional":
      return { tone: "provisional", label: "Provisional", checkedOn: null };
    case "unpublished":
      return { tone: "pending", label: "Not yet published by the Mela administration", checkedOn: null };
  }
}
