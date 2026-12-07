/**
 * Home-page content. Kept as data so a CMS can replace it later (DESIGN.md §11).
 *
 * IMAGES: assets/photos/home/ holds AI-generated, illustrative photos made from
 * docs/design/image-prompts.md and sized by scripts/images/optimise-photos.py. They show
 * no real person. Replace with real, licensed photographs (with consent records for
 * identifiable people) when available — see docs/known-gaps.md G-01.
 * The alt texts live in lib/i18n/messages/*.ts (all languages): if a picture changes
 * what it shows, update its alt there too.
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

import heroSangam from "@/assets/photos/home/hero-sangam.webp";
import heroSangamMobile from "@/assets/photos/home/hero-sangam-mobile.webp";
import heroMelaCity from "@/assets/photos/home/hero-mela-city.webp";
import heroKalpvas from "@/assets/photos/home/hero-kalpvas.webp";
import heroAkharas from "@/assets/photos/home/hero-akharas.webp";
import heroTentsDusk from "@/assets/photos/home/hero-tents-dusk.webp";
import worldTriveni from "@/assets/photos/home/world-triveni-sangam.webp";
import worldKalpvas from "@/assets/photos/home/world-kalpvas.webp";
import worldAkharas from "@/assets/photos/home/world-akharas.webp";
import worldMelaCity from "@/assets/photos/home/world-mela-city.webp";
import interestSpiritual from "@/assets/photos/home/interest-spiritual-journeys.webp";
import interestRituals from "@/assets/photos/home/interest-rituals-practices.webp";
import interestCulture from "@/assets/photos/home/interest-culture-arts.webp";
import interestPeople from "@/assets/photos/home/interest-people-communities.webp";
import interestMelaCity from "@/assets/photos/home/interest-mela-city.webp";
import interestGeography from "@/assets/photos/home/interest-sacred-geography.webp";
import storyPortrait from "@/assets/photos/home/story-people-of-the-mela.webp";
import mapAerial from "@/assets/photos/home/map-mela-city.webp";
import bannerTentCity from "@/assets/photos/home/banner-tent-city-dawn.webp";
import dayDawn from "@/assets/photos/home/day-dawn.webp";
import dayMorning from "@/assets/photos/home/day-morning.webp";
import dayKatha from "@/assets/photos/home/day-katha.webp";
import daySunset from "@/assets/photos/home/day-sunset.webp";
import dayAarti from "@/assets/photos/home/day-aarti.webp";

/** `mobileImage`: a portrait (4:5) crop for phones, shown below 768 px (art direction). */
export type HeroSlide = { image: StaticImageData; mobileImage?: StaticImageData; alt: string; location: string };

export const hero = {
  eyebrow: "The living gathering at Prayagraj",
  title: "Discover Magh Mela",
  subtitle:
    "An extraordinary confluence of faith, tradition, people and a temporary living city.",
  searchPlaceholder: "Search places, traditions, experiences, people…",
  slides: [
    {
      image: heroSangam,
      mobileImage: heroSangamMobile,
      alt: "A sadhu in a saffron shawl looks across the Sangam at sunrise, with boats and crowds on the ghats.",
      location: "Triveni Sangam, Prayagraj",
    },
    {
      image: heroMelaCity,
      alt: "The Mela City at dusk, rows of lit tents stretching to the horizon.",
      location: "Mela City, Prayagraj",
    },
    {
      image: heroKalpvas,
      alt: "White and red Kalpvasi tents glowing in the evening.",
      location: "Kalpvasi camps",
    },
    {
      image: heroAkharas,
      alt: "Sadhus in saffron turbans gathered at an Akhara camp.",
      location: "Akhara camps",
    },
    {
      image: heroTentsDusk,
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
  /** The page this world opens (an existing page where one already covers it). */
  href: string;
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
    href: "/places/triveni-sangam",
    title: "Triveni Sangam",
    description: "The sacred confluence of Ganga, Yamuna and Saraswati",
    image: worldTriveni,
    alt: "Aerial view of the Sangam with crowds along the river banks at dusk.",
  },
  {
    slug: "kalpvas",
    href: "/discover/kalpvas",
    title: "Kalpvas",
    description: "A traditional vow of spiritual living by the Sangam",
    image: worldKalpvas,
    alt: "Kalpvasi tents lit up in the evening.",
  },
  {
    slug: "akharas",
    href: "/discover/akharas",
    title: "Akharas",
    description: "Spiritual orders, traditions and a living lineage",
    image: worldAkharas,
    alt: "Sadhus of an Akhara in saffron turbans.",
  },
  {
    slug: "mela-city",
    href: "/discover/mela-city",
    title: "Mela City",
    description: "The extraordinary temporary city at Prayagraj",
    image: worldMelaCity,
    alt: "The Mela City at night seen from above.",
  },
];

export type Interest = { slug: string; href: string; label: string; image: StaticImageData };

/**
 * Thumbnails here are decorative (the label names the link), so they use alt="".
 * Two interests open the page that already covers them (one page per topic, no duplicates):
 * People & Communities → /people, The Mela City → /discover/mela-city (lib/content/interests.ts).
 */
export const interests: Interest[] = [
  { slug: "spiritual-journeys", href: "/interests/spiritual-journeys", label: "Spiritual Journeys", image: interestSpiritual },
  { slug: "rituals-practices", href: "/interests/rituals-practices", label: "Rituals & Practices", image: interestRituals },
  { slug: "culture-arts", href: "/interests/culture-arts", label: "Culture & Arts", image: interestCulture },
  { slug: "people-communities", href: "/people", label: "People & Communities", image: interestPeople },
  { slug: "the-mela-city", href: "/discover/mela-city", label: "The Mela City", image: interestMelaCity },
  { slug: "sacred-geography", href: "/interests/sacred-geography", label: "Sacred Geography", image: interestGeography },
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
  image: bannerTentCity,
};

/**
 * "A day at the Mela" — a pinned scroll story (components/home/day-at-the-mela.tsx).
 * Photos are decorative (alt=""): each moment's caption describes the scene in words.
 * Same order as `home.day.moments` in lib/i18n/messages/*.ts.
 */
export const dayAtTheMela = {
  eyebrow: "A day at the Mela",
  title: "From the first dip to the last lamp",
  intro: "Scroll through one winter day on the sands of the Sangam.",
  moments: [
    {
      time: "Before sunrise",
      title: "The first dip",
      body: "Pilgrims walk through the cold mist to bathe at the Sangam and offer water to the rising sun.",
      image: dayDawn,
    },
    {
      time: "Morning",
      title: "Boats among the gulls",
      body: "Boatmen row families out to the confluence while winter gulls circle over the water.",
      image: dayMorning,
    },
    {
      time: "Midday",
      title: "Katha in the camps",
      body: "Saints and teachers give discourses in the tents. Kalpvasis listen, chant and keep their vows.",
      image: dayKatha,
    },
    {
      time: "Sunset",
      title: "Across the pontoon bridges",
      body: "Crowds cross the floating bridges between the sectors as the sun sinks into the haze.",
      image: daySunset,
    },
    {
      time: "Evening",
      title: "Aarti and floating lamps",
      body: "Lamps are raised at the ghats and leaf-cup diyas drift on the river as the tent city lights up.",
      image: dayAarti,
    },
  ],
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
    day: {
      ...dayAtTheMela,
      ...h.day,
      moments: dayAtTheMela.moments.map((m, i) => ({ ...m, ...h.day.moments[i] })),
    },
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
