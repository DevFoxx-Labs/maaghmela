/**
 * Lead photos for guide, place and snan-day pages, keyed by page path or slug.
 *
 * Kept apart from the text modules (guides.ts, places.ts, snan.ts) because those are also
 * imported by the Node test scripts, which cannot import image files. Only pages and
 * components import this file.
 *
 * Every photo here is AI-generated and illustrative (docs/design/image-prompts.md, G-01):
 * the caption says so, and a real temple's picture says it is not a photo of that temple.
 * Masters live in assets/photos/ and are built by scripts/images/optimise-photos.py.
 */
import type { StaticImageData } from "next/image";

import handbook from "@/assets/photos/guides/handbook.webp";
import kalpvas from "@/assets/photos/guides/kalpvas.webp";
import gettingThere from "@/assets/photos/guides/getting-there.webp";
import guidelines from "@/assets/photos/guides/guidelines.webp";
import help from "@/assets/photos/guides/help.webp";
// Same file as hero slide 4: one download serves both.
import akharas from "@/assets/photos/home/hero-akharas.webp";
import stay from "@/assets/photos/guides/stay.webp";
import facilities from "@/assets/photos/guides/facilities.webp";
import snanIndex from "@/assets/photos/snan/index.webp";
import makarSankranti from "@/assets/photos/snan/makar-sankranti.webp";
import paushPurnima from "@/assets/photos/snan/paush-purnima.webp";
import mauniAmavasya from "@/assets/photos/snan/mauni-amavasya.webp";
import basantPanchami from "@/assets/photos/snan/basant-panchami.webp";
import maghiPurnima from "@/assets/photos/snan/maghi-purnima.webp";
import mahaShivratri from "@/assets/photos/snan/maha-shivratri.webp";
import placesIndex from "@/assets/photos/places/index.webp";
import triveniSangam from "@/assets/photos/places/triveni-sangam.webp";
import badeHanuman from "@/assets/photos/places/bade-hanuman-mandir.webp";
// Same file as the home page's "A day at the Mela" katha scene.
import peopleIndex from "@/assets/photos/home/day-katha.webp";
// The pages below reuse home-page photos: one file, one download, shared cache.
import discoverHub from "@/assets/photos/home/hero-tents-dusk.webp";
import melaCity from "@/assets/photos/home/world-mela-city.webp";
import calendar from "@/assets/photos/home/banner-tent-city-dawn.webp";
import experiences from "@/assets/photos/home/day-aarti.webp";
import spiritual from "@/assets/photos/home/interest-spiritual-journeys.webp";
import rituals from "@/assets/photos/home/interest-rituals-practices.webp";
import culture from "@/assets/photos/home/interest-culture-arts.webp";
import geography from "@/assets/photos/home/interest-sacred-geography.webp";
import storyPeople from "@/assets/photos/home/story-people-of-the-mela.webp";
import storyHistory from "@/assets/photos/home/world-triveni-sangam.webp";
import storyDay from "@/assets/photos/home/day-dawn.webp";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Shown under the picture. */
  caption: string;
};

const ILLUSTRATIVE = "Illustrative image.";
const NOT_THIS_TEMPLE = "Illustrative image, not a photograph of this temple.";

/** Guide pages and the Handbook and Sacred Sites indexes, keyed by path (also the Handbook cards). */
export const guidePhotos: Record<string, Photo> = {
  "/guides": {
    src: handbook,
    alt: "A woollen shawl, brass lota, steel bottle, rudraksha beads and a cloth bag laid out on sand.",
    caption: ILLUSTRATIVE,
  },
  "/snan-dates": {
    src: snanIndex,
    alt: "Pilgrims in shawls stand in a line at the water's edge of the Sangam at sunrise, with gulls and boats.",
    caption: ILLUSTRATIVE,
  },
  "/discover/kalpvas": {
    src: kalpvas,
    alt: "An elderly woman in a white shawl reads a prayer book inside a straw-floored Kalpvasi tent, a tulsi plant at the door.",
    caption: ILLUSTRATIVE,
  },
  "/discover/akharas": {
    src: akharas,
    alt: "Sadhus in saffron shawls and turbans walk toward an akhara camp gate with a tall trident and saffron flags.",
    caption: ILLUSTRATIVE,
  },
  "/guides/getting-there": {
    src: gettingThere,
    alt: "Pilgrims carrying bags and bundles walk along a sand road toward the tents and flags of the Mela.",
    caption: ILLUSTRATIVE,
  },
  "/guides/guidelines": {
    src: guidelines,
    alt: "Winter packing for the Mela: woollen socks and cap, a shawl, torch, medicine pouch, steel tiffin, towel and slippers.",
    caption: ILLUSTRATIVE,
  },
  "/help": {
    src: help,
    alt: "A volunteer in a reflective jacket guides an elderly pilgrim couple past a help tent with a green cross.",
    caption: ILLUSTRATIVE,
  },
  "/places": {
    src: placesIndex,
    alt: "Pilgrims in the river at the Sangam raise brass lotas to the rising sun, boats and saffron flags behind them.",
    caption: ILLUSTRATIVE,
  },
  "/guides/stay": {
    src: stay,
    alt: "A tent cottage with a quilted bed, rug and lamp, its door open to the river.",
    caption: ILLUSTRATIVE,
  },
  "/people": {
    src: peopleIndex,
    alt: "Pilgrims in winter shawls sit on rugs in a saffron tent, listening to a white-bearded saint speaking from a low stage.",
    caption: ILLUSTRATIVE,
  },
  "/people/kalpvasis": {
    src: kalpvas,
    alt: "An elderly woman in a white shawl reads a prayer book inside a straw-floored Kalpvasi tent, a tulsi plant at the door.",
    caption: ILLUSTRATIVE,
  },
  "/people/prayagwals": {
    src: paushPurnima,
    alt: "A priest ties a sacred thread on an elderly Kalpvasi's wrist outside a tent, beside freshly sown barley.",
    caption: ILLUSTRATIVE,
  },
  "/guides/facilities": {
    src: facilities,
    alt: "Pilgrims fill bottles and brass lotas at a row of steel drinking-water taps near a medical tent.",
    caption: ILLUSTRATIVE,
  },
  "/discover": {
    src: discoverHub,
    alt: "Saffron flags flying over the tent city of the Magh Mela at dusk.",
    caption: ILLUSTRATIVE,
  },
  "/discover/magh-mela-prayagraj": {
    src: discoverHub,
    alt: "Saffron flags flying over the tent city of the Magh Mela at dusk.",
    caption: ILLUSTRATIVE,
  },
  "/discover/mela-city": {
    src: melaCity,
    alt: "The Mela City at night seen from above, rows of lit tents and roads on the riverbed.",
    caption: ILLUSTRATIVE,
  },
  "/calendar": {
    src: calendar,
    alt: "Pilgrims in shawls walk along a sand lane between tents at sunrise, cooking fires smoking, boats on the river beyond.",
    caption: ILLUSTRATIVE,
  },
  "/experiences": {
    src: experiences,
    alt: "Priests in red shawls raise tiered brass lamps at the evening aarti on a ghat, devotees with folded hands behind them.",
    caption: ILLUSTRATIVE,
  },
  "/interests/spiritual-journeys": {
    src: spiritual,
    alt: "Barefoot pilgrims in shawls walk in a line across the sand toward the river at dawn.",
    caption: ILLUSTRATIVE,
  },
  "/interests/rituals-practices": {
    src: rituals,
    alt: "Two hands release a leaf-cup diya filled with marigold petals onto the river at dawn.",
    caption: ILLUSTRATIVE,
  },
  "/interests/culture-arts": {
    src: culture,
    alt: "A bhajan group in a canvas pandal: an elderly man plays the harmonium beside a dholak player, under marigold garlands.",
    caption: ILLUSTRATIVE,
  },
  "/interests/sacred-geography": {
    src: geography,
    alt: "Aerial view of the confluence, where a greener river meets a paler one in a curving line, with small boats.",
    caption: ILLUSTRATIVE,
  },
  "/stories/people-of-the-mela": {
    src: storyPeople,
    alt: "Portrait of an elderly sadhu with a long white beard and tilak.",
    caption: ILLUSTRATIVE,
  },
  "/stories/history-of-magh-mela": {
    src: storyHistory,
    alt: "Aerial view of the Sangam with crowds along the river banks at dusk.",
    caption: ILLUSTRATIVE,
  },
  "/stories/a-day-at-the-mela": {
    src: storyDay,
    alt: "A pilgrim standing waist-deep in the river pours water from a brass lota toward the rising sun.",
    caption: ILLUSTRATIVE,
  },
};

/** Snan-day pages, keyed by snan slug. */
export const snanPhotos: Record<string, Photo> = {
  "makar-sankranti": {
    src: makarSankranti,
    alt: "Pilgrims bathe at the Sangam on a winter morning with kites in the sky; laddoos and khichdi on a leaf plate in front.",
    caption: ILLUSTRATIVE,
  },
  "paush-purnima": {
    src: paushPurnima,
    alt: "A priest ties a sacred thread on an elderly Kalpvasi's wrist outside a tent, beside freshly sown barley.",
    caption: ILLUSTRATIVE,
  },
  "mauni-amavasya": {
    src: mauniAmavasya,
    alt: "Pilgrims walk silently through dense dawn fog toward the river, carrying small lamps.",
    caption: ILLUSTRATIVE,
  },
  "basant-panchami": {
    src: basantPanchami,
    alt: "Pilgrims in yellow with marigold garlands fold their hands at the river at sunrise.",
    caption: ILLUSTRATIVE,
  },
  "maghi-purnima": {
    src: maghiPurnima,
    alt: "A full moon over the Sangam with floating lamps; a Kalpvasi family rolls up a straw mat outside their tent.",
    caption: ILLUSTRATIVE,
  },
  "maha-shivratri": {
    src: mahaShivratri,
    alt: "A Shiva lingam covered in bel leaves, flowers and milk at a riverside shrine at night, devotees praying behind.",
    caption: ILLUSTRATIVE,
  },
};

/**
 * Place pages, keyed by place slug. Only places with a suitable picture are listed;
 * the others show no photo until a real one is licensed (an AI image of a real temple
 * would show the wrong building).
 */
export const placePhotos: Record<string, Photo> = {
  "triveni-sangam": {
    src: triveniSangam,
    alt: "Pilgrims stand waist-deep at the Sangam at sunrise offering water from brass lotas, with boats and gulls behind.",
    caption: ILLUSTRATIVE,
  },
  "bade-hanuman-mandir": {
    src: badeHanuman,
    alt: "Devotees carrying marigold garlands queue at a temple gate beside an old fort wall.",
    caption: NOT_THIS_TEMPLE,
  },
};
