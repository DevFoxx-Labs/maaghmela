/**
 * Home-page content. Kept as data so a CMS can replace it later (DESIGN.md §11).
 *
 * IMAGES: every image under assets/placeholder/ is a crop of the design mockup and
 * a TEMPORARY placeholder. Replace with real, licensed photographs (with consent
 * records for identifiable people) before launch — see docs/known-gaps.md G-01.
 */
import type { StaticImageData } from "next/image";
import type { IconSvgElement } from "@hugeicons/react";
import {
  BedIcon,
  BookOpen01Icon,
  Bus01Icon,
  Calendar03Icon,
  Compass01Icon,
  FlowerIcon,
  InformationCircleIcon,
  Layers01Icon,
  SecurityCheckIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

import { sections, type SectionKey } from "./sections.ts";
import type { Messages } from "../i18n/messages/en.ts";
import { format } from "../i18n/format.ts";

import heroSangam from "@/assets/placeholder/hero-sangam.png";
import worldTriveni from "@/assets/placeholder/world-triveni-sangam.png";
import worldKalpvas from "@/assets/placeholder/world-kalpvas.png";
import worldAkharas from "@/assets/placeholder/world-akharas.png";
import worldMelaCity from "@/assets/placeholder/world-mela-city.png";
import interestSpiritual from "@/assets/placeholder/interest-spiritual-journeys.png";
import interestRituals from "@/assets/placeholder/interest-rituals-practices.png";
import interestCulture from "@/assets/placeholder/interest-culture-arts.png";
import interestPeople from "@/assets/placeholder/interest-people-communities.png";
import interestMelaCity from "@/assets/placeholder/interest-mela-city.png";
import interestGeography from "@/assets/placeholder/interest-sacred-geography.png";
import storyPortrait from "@/assets/placeholder/story-people-of-the-mela.png";
import mapAerial from "@/assets/placeholder/map-mela-city.png";
import bannerTents from "@/assets/placeholder/banner-tents-dusk.png";

export type HeroSlide = { image: StaticImageData; alt: string; location: string };

export const hero = {
  eyebrow: "The living gathering at Prayagraj",
  title: "Discover Magh Mela",
  subtitle:
    "An extraordinary confluence of faith, tradition, people and a temporary living city.",
  searchPlaceholder: "Search places, traditions, experiences, people…",
  slides: [
    {
      image: heroSangam,
      alt: "A sadhu in a saffron shawl looks across the Sangam at sunrise, with boats and crowds on the ghats.",
      location: "Triveni Sangam, Prayagraj",
    },
    {
      image: worldMelaCity,
      alt: "The Mela City at dusk, rows of lit tents stretching to the horizon.",
      location: "Mela City, Prayagraj",
    },
    {
      image: worldKalpvas,
      alt: "White and red Kalpvasi tents glowing in the evening.",
      location: "Kalpvasi camps",
    },
    {
      image: worldAkharas,
      alt: "Sadhus in saffron turbans gathered at an Akhara camp.",
      location: "Akhara camps",
    },
    {
      image: bannerTents,
      alt: "Saffron flags flying over the tent city at dusk.",
      location: "The tent city at dusk",
    },
  ] satisfies HeroSlide[],
};

export type QuickLink = { label: string; href: string; icon: IconSvgElement };

export const quickAccess: QuickLink[] = [
  { label: "Explore the Mela", href: "/discover", icon: Compass01Icon },
  { label: "Meet People", href: "/people", icon: UserGroupIcon },
  { label: "Discover Traditions", href: "/interests/rituals-practices", icon: FlowerIcon },
  { label: "Read Stories", href: "/stories", icon: BookOpen01Icon },
  { label: "Witness the Rituals", href: sections.experiences.href, icon: Calendar03Icon },
  { label: "Prepare Your Yatra", href: sections.handbook.href, icon: Layers01Icon },
];

export type World = {
  slug: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
};

export const worldsIntro = {
  eyebrow: "Explore Magh Mela",
  title: "The many worlds of Magh Mela",
  body: "From the sacred Sangam to the vibrant Mela City, explore the places, people, practices and living traditions that make it unique.",
  cta: { label: "Explore the Mela", href: "/discover" },
};

export const worlds: World[] = [
  {
    slug: "triveni-sangam",
    title: "Triveni Sangam",
    description: "The sacred confluence of Ganga, Yamuna and Saraswati",
    image: worldTriveni,
    alt: "Aerial view of the Sangam with crowds along the river banks at dusk.",
  },
  {
    slug: "kalpvas",
    title: "Kalpvas",
    description: "A traditional vow of spiritual living by the Sangam",
    image: worldKalpvas,
    alt: "Kalpvasi tents lit up in the evening.",
  },
  {
    slug: "akharas",
    title: "Akharas",
    description: "Spiritual orders, traditions and a living lineage",
    image: worldAkharas,
    alt: "Sadhus of an Akhara in saffron turbans.",
  },
  {
    slug: "mela-city",
    title: "Mela City",
    description: "The extraordinary temporary city at Prayagraj",
    image: worldMelaCity,
    alt: "The Mela City at night seen from above.",
  },
];

export type Interest = { slug: string; label: string; image: StaticImageData };

/** Thumbnails here are decorative (the label names the link), so they use alt="". */
export const interests: Interest[] = [
  { slug: "spiritual-journeys", label: "Spiritual Journeys", image: interestSpiritual },
  { slug: "rituals-practices", label: "Rituals & Practices", image: interestRituals },
  { slug: "culture-arts", label: "Culture & Arts", image: interestCulture },
  { slug: "people-communities", label: "People & Communities", image: interestPeople },
  { slug: "the-mela-city", label: "The Mela City", image: interestMelaCity },
  { slug: "sacred-geography", label: "Sacred Geography", image: interestGeography },
];

export const featuredStory = {
  eyebrow: "Featured story",
  title: "People of the Mela",
  excerpt:
    "Meet the saints, Kalpvasis, volunteers, craftspeople and pilgrims who keep this living tradition alive.",
  href: "/stories/people-of-the-mela",
  image: storyPortrait,
  alt: "Portrait of an elderly sadhu with a long white beard and tilak.",
  /** When a captioned video exists, add { src, duration } and the card shows a play facade (G-05). */
  video: null as null | { src: string; duration: string },
};

/** Mela dates and snan days live in ./edition.ts (facts from the official notice only). */
export { melaEdition, type MelaEdition, type SnanSlug } from "./edition.ts";

export const calendarLinks = [
  { label: sections.snan.label, href: sections.snan.href },
  { label: "Events & Discourses", href: "/calendar#events" },
  { label: "Mela Schedule", href: "/calendar#schedule" },
];

export const mapTeaser = {
  title: "Explore the Mela City",
  body: "Sangam, ghats, temples and stations. See where you are and save your camp.",
  cta: { label: `Open the ${sections.map.label}`, href: sections.map.href },
  image: mapAerial,
};

export const planVisit = {
  title: "Prepare Your Yatra",
  body: "Considered, practical counsel for a safe and meaningful pilgrimage.",
  cta: { label: `Open the ${sections.handbook.label}`, href: sections.handbook.href },
  items: [
    { title: sections.stay.label, body: "Kalpvasi tents, camps and stays nearby", href: sections.stay.href, icon: BedIcon },
    { title: sections.reach.label, body: "Rail, air and road, and snan-day routes", href: sections.reach.href, icon: Bus01Icon },
    { title: sections.essentials.label, body: "Medical aid, water and help points", href: sections.essentials.href, icon: SecurityCheckIcon },
    { title: "Mela Etiquette", body: "Customs to honour and what to carry", href: sections.etiquette.href, icon: InformationCircleIcon },
  ],
};

export const closingBanner = {
  title: "Experience. Understand. Participate.",
  body: "Be part of one of the world's most remarkable living gatherings.",
  cta: { label: "Begin your yatra", href: sections.handbook.href },
  image: bannerTents,
};

/** Header and mobile-menu links. Names come from ./sections.ts (our own voice, one source). */
const mainNavKeys = [
  { key: "places", form: "label" },
  { key: "map", form: "label" },
  { key: "people", form: "label" },
  { key: "stories", form: "label" },
  { key: "experiences", form: "label" },
  { key: "handbook", form: "short" },
] as const satisfies readonly { key: SectionKey; form: "label" | "short" }[];

export const mainNav = mainNavKeys.map(({ key, form }) => ({ label: sections[key][form], href: sections[key].href }));

/**
 * The home page and navigation in one language: same images, links and icons as above, with
 * the text from lib/i18n/messages/<code>.ts. English input gives the English constants back.
 */
export function homeContent(t: Messages) {
  const h = t.home;
  const label = (key: SectionKey, form: "label" | "short" = "label") => t.sections[key][form];
  return {
    hero: {
      ...hero,
      ...h.hero,
      slides: hero.slides.map((s, i) => ({ ...s, ...h.hero.slides[i] })),
    },
    quickAccess: quickAccess.map((q, i) => ({ ...q, label: h.quickAccess[i] })),
    worldsIntro: { ...worldsIntro, ...h.worlds, cta: { ...worldsIntro.cta, label: h.worlds.cta } },
    worlds: worlds.map((w, i) => ({ ...w, ...h.worlds.items[i] })),
    interests: interests.map((x, i) => ({ ...x, label: h.interests.items[i] })),
    featuredStory: { ...featuredStory, ...h.story },
    calendarLinks: [
      { label: label("snan"), href: sections.snan.href },
      { label: h.calendar.events, href: calendarLinks[1].href },
      { label: h.calendar.schedule, href: calendarLinks[2].href },
    ],
    mapTeaser: {
      ...mapTeaser,
      title: h.map.title,
      body: h.map.body,
      alt: h.map.alt,
      cta: { ...mapTeaser.cta, label: format(h.map.cta, { atlas: label("map") }) },
    },
    planVisit: {
      ...planVisit,
      title: h.plan.title,
      body: h.plan.body,
      cta: { ...planVisit.cta, label: format(h.plan.cta, { handbook: label("handbook") }) },
      items: planVisit.items.map((p, i) => ({ ...p, ...h.plan.items[i] })),
    },
    closingBanner: { ...closingBanner, ...h.closing, cta: { ...closingBanner.cta, label: h.closing.cta } },
    mainNav: mainNavKeys.map(({ key, form }) => ({ label: label(key, form), href: sections[key].href })),
  };
}

export type HomeContent = ReturnType<typeof homeContent>;
