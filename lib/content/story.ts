/**
 * The "story" view of a profile page (People, Akharas): the same facts as the guide, arranged
 * for a visual layout (hero, fact tiles, chapters, courtesies) instead of an article.
 * Built by `personStory` (person-guide.ts) and `akharaStory` (akhara-guide.ts); rendered by
 * `components/story/story-article.tsx`. The `guide` inside still feeds metadata and JSON-LD.
 */
import type { Guide, Section } from "./types.ts";

/** Which icon a fact tile shows (mapped to a Hugeicon in the component). */
export type StoryFactIcon =
  | "aka"
  | "tradition"
  | "where"
  | "when"
  | "recognise"
  | "lived"
  | "connection"
  | "knownFrom"
  | "certainty"
  | "formal"
  | "deity"
  | "seat"
  | "founded"
  | "snan"
  | "count"
  | "council"
  | "magh";

export type StoryFact = {
  icon: StoryFactIcon;
  label: string;
  value: string;
  /** Spans the full row and gets the accent treatment (e.g. "How to recognise them"). */
  feature?: boolean;
};

/** Colour family of the hero and accents. Uses theme tokens only. */
export type StoryTone = "maroon" | "forest" | "sand";

export type Story = {
  guide: Guide;
  /** The name in the other script, shown under the title. */
  altName: { text: string; lang: string };
  /** Short chips in the hero, e.g. tradition, era. */
  badges: string[];
  tone: StoryTone;
  facts: StoryFact[];
  /** A caution under the fact tiles (e.g. "this comes from tradition"). */
  factsNote?: string;
  /** The content chapters, in order. */
  chapters: Section[];
  /** "Meeting them respectfully" and the like, shown as numbered cards. */
  courtesies: { id: string; heading: string; items: string[] } | null;
  /** Corrections / privacy text shown with the sources at the end (optional). */
  closing?: Section;
};
