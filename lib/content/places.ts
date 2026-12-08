/**
 * Places around the Sangam. Descriptions are general and widely known; no opening hours,
 * fees or years we haven't verified.
 *
 * COORDINATES ARE APPROXIMATE (`coordsChecked: false`; `coordsSource` says whether they come from
 * OpenStreetMap or our estimate): used only to sort "Places near me"
 * and shown as a rounded straight-line distance labelled "approximate". Directions never use
 * them: they open a Google Maps search by place name. An editor must verify them (G-20).
 */
import { melaEdition } from "./edition.ts";
import type { Faq, FactCheck } from "./types.ts";

export type PlaceKind = "sangam" | "ghat" | "temple";

export const placeKinds: Record<PlaceKind, { label: string; plural: string }> = {
  sangam: { label: "Confluence", plural: "The Sangam" },
  ghat: { label: "Ghat", plural: "Ghats" },
  temple: { label: "Temple", plural: "Temples" },
};

export type Place = {
  slug: string;
  name: string;
  nameHi: string;
  kind: PlaceKind;
  /** One line for cards and the meta description. */
  summary: string;
  about: string[];
  visit: string[];
  /** Search text for the Google Maps directions link. */
  mapsQuery: string;
  coords: { lat: number; lng: number };
  /** "osm" = position taken from OpenStreetMap (map build in lib/map/config.ts); "estimate" = ours. */
  coordsSource: "osm" | "estimate";
  coordsChecked: boolean;
  faqs: Faq[];
};

export const placesFactCheck: FactCheck = {
  checkedOn: null,
  sources: [
    { label: "Prayagraj district administration", href: "https://prayagraj.nic.in" },
    { label: "Uttar Pradesh Tourism", href: "https://uptourism.gov.in" },
  ],
};

export const places: Place[] = [
  {
    slug: "triveni-sangam",
    name: "Triveni Sangam",
    nameHi: "त्रिवेणी संगम",
    kind: "sangam",
    summary: "The confluence of the Ganga, the Yamuna and the hidden Saraswati: the heart of the Magh Mela.",
    about: [
      "The Triveni Sangam is where the muddy-brown **Ganga** and the greener **Yamuna** meet, and where tradition holds that the hidden **Saraswati** joins them from below. You can often see the line where the two colours of water meet.",
      "Bathing here is believed to wash away sins, and it is the reason the Magh Mela, the Kumbh and the Ardh Kumbh are held at Prayagraj. During the Mela the sandbanks around the Sangam become a temporary city of tents, roads and pontoon bridges.",
    ],
    visit: [
      "Most pilgrims reach the Sangam point **by boat** from the ghats near the fort, such as Saraswati Ghat or the ghats along the Ganga. Use registered boats, agree the fare first, and wear the life jacket.",
      "On main [snan days](/snan-dates) the police direct crowds to bathing ghats spread along the river. Bathe where you are directed.",
      "Bathe only inside the barricaded area, close to the bank.",
    ],
    mapsQuery: "Triveni Sangam, Prayagraj",
    coords: { lat: 25.4266, lng: 81.88758 },
    coordsSource: "osm",
    coordsChecked: false,
    faqs: [
      {
        q: "Can you see the Saraswati at the Sangam?",
        a: "No. By tradition the Saraswati flows hidden, underground, and joins the Ganga and Yamuna unseen. What you can see is where the Ganga and Yamuna meet.",
      },
      {
        q: "How do I reach the exact Sangam point?",
        a: "Usually by boat from the ghats near the fort. On main snan days the crowd is directed to bathing ghats along the river, where the dip carries the same blessing.",
      },
    ],
  },
  {
    slug: "bade-hanuman-mandir",
    name: "Bade Hanuman Mandir (Lete Hanuman)",
    nameHi: "बड़े हनुमान मंदिर (लेटे हनुमान)",
    kind: "temple",
    summary: "A temple near the Sangam with a large reclining image of Hanuman, visited by most pilgrims after their dip.",
    about: [
      "Near the fort and close to the Sangam, this temple is famous for its large image of **Hanuman lying down** (lete), set below ground level. It is one of the most visited temples in Prayagraj, and many pilgrims come here straight after bathing.",
      "When the Ganga rises in the monsoon, the water often reaches the image. Devotees say the Ganga comes to bathe Hanuman.",
    ],
    visit: [
      "Queues can be long on snan days and Tuesdays and Saturdays. Follow the queue and the volunteers.",
      "Keep footwear and bags where the temple asks you to.",
    ],
    mapsQuery: "Bade Hanuman Mandir, Prayagraj",
    coords: { lat: 25.43358, lng: 81.87916 },
    coordsSource: "osm",
    coordsChecked: false,
    faqs: [
      {
        q: "Why is Hanuman lying down at this temple?",
        a: "Local tradition tells several stories about the reclining image. It is one of very few temples in India where Hanuman is worshipped lying down.",
      },
    ],
  },
  {
    slug: "akshayvat-patalpuri",
    name: "Akshayvat and Patalpuri Temple",
    nameHi: "अक्षयवट और पातालपुरी मंदिर",
    kind: "temple",
    summary: "The 'immortal banyan tree' and an underground temple inside the fort by the Sangam.",
    about: [
      "**Akshayvat** means the undying banyan. It is described in the Puranas, and pilgrims regard a visit to it as part of the Prayag pilgrimage. The tree and the underground **Patalpuri temple** stand inside the fort built in the Mughal period beside the Sangam.",
      "Because the fort is used by the army, visiting arrangements are set by the authorities.",
    ],
    visit: [
      "Check the current entry route and timings locally before you go; they can change, especially on main snan days.",
      "Carry ID and keep bags small; security checks are likely.",
    ],
    mapsQuery: "Akshayvat, Prayagraj Fort",
    coords: { lat: 25.43253, lng: 81.87772 },
    coordsSource: "osm",
    coordsChecked: false,
    faqs: [
      {
        q: "Can the public visit Akshayvat?",
        a: "Visiting arrangements are set by the authorities because the tree is inside the fort. Check the current route and timings locally.",
      },
    ],
  },
  {
    slug: "saraswati-ghat",
    name: "Saraswati Ghat",
    nameHi: "सरस्वती घाट",
    kind: "ghat",
    summary: "A stepped ghat on the Yamuna beside the fort, a common starting point for boats to the Sangam.",
    about: [
      "Saraswati Ghat lies on the **Yamuna**, beside the fort. Its wide steps are popular for an evening walk and for watching the river, and boats leave from here for the Sangam point.",
    ],
    visit: [
      "Agree the boat fare before boarding, use registered boats, and wear the life jacket.",
      "Don't board an overloaded boat, even if you are in a hurry.",
    ],
    mapsQuery: "Saraswati Ghat, Prayagraj",
    coords: { lat: 25.4262, lng: 81.8705 },
    coordsSource: "estimate",
    coordsChecked: false,
    faqs: [],
  },
  {
    slug: "mankameshwar-mandir",
    name: "Mankameshwar Mandir",
    nameHi: "मनकामेश्वर मंदिर",
    kind: "temple",
    summary: "A Shiva temple on the bank of the Yamuna, near Saraswati Ghat.",
    about: [
      "Mankameshwar is an old **Shiva temple** on the bank of the Yamuna, west of the fort. The name refers to Shiva as the one who fulfils the wishes of the mind. It is especially crowded on Mondays and on Maha Shivratri.",
    ],
    visit: ["On Mondays and Maha Shivratri expect long queues; go early."],
    mapsQuery: "Mankameshwar Mandir, Prayagraj",
    coords: { lat: 25.4265, lng: 81.869 },
    coordsSource: "estimate",
    coordsChecked: false,
    faqs: [],
  },
  {
    slug: "shankar-viman-mandapam",
    name: "Shankar Viman Mandapam",
    nameHi: "शंकर विमान मंडपम",
    kind: "temple",
    summary: "A multi-storey temple near the Sangam built in the South Indian style.",
    about: [
      "Shankar Viman Mandapam is a tall, **multi-storey temple** near the Sangam, built in the South Indian (Dravidian) style and associated with Adi Shankaracharya. Each floor has its own shrines.",
    ],
    visit: ["Take off footwear at the entrance. The upper floors are reached by stairs."],
    mapsQuery: "Shankar Viman Mandapam, Prayagraj",
    coords: { lat: 25.43518, lng: 81.87952 },
    coordsSource: "osm",
    coordsChecked: false,
    faqs: [],
  },
  {
    slug: "alopi-devi-mandir",
    name: "Alopi Devi Mandir",
    nameHi: "अलोपी देवी मंदिर",
    kind: "temple",
    summary: "Alop Shankari: the goddess temple at Alopibagh where a wooden cradle is worshipped instead of an idol.",
    about: [
      "At Alopi Devi (Alopi Shankari) temple there is **no idol**. Devotees worship a wooden cradle (doli). The name means the goddess who disappeared, and the temple is counted among the Shakti Peeths by many devotees.",
    ],
    visit: ["It is in the city at Alopibagh, a short ride from the Mela area."],
    mapsQuery: "Alopi Devi Mandir, Alopibagh, Prayagraj",
    // Not in OpenStreetMap by name (2026-12-08). Point from a published temple listing near the
    // Alopibagh chauraha; agrees with kumbh.gov.in ("about 3 km north-west of the Sangam"). Check on the ground (G-20).
    coords: { lat: 25.44415, lng: 81.87087 },
    coordsSource: "estimate",
    coordsChecked: false,
    faqs: [],
  },
  {
    slug: "nagvasuki-mandir",
    name: "Nagvasuki Mandir",
    nameHi: "नागवासुकि मंदिर",
    kind: "temple",
    summary: "The temple of Vasuki, king of serpents, on the Ganga at north Daraganj, about 3.5 km north of the Sangam.",
    about: [
      "This temple on the bank of the **Ganga** at Daraganj is dedicated to **Vasuki**, the serpent king of Hindu tradition. Many pilgrims visit it as part of their Prayag pilgrimage, especially on Nag Panchami.",
    ],
    visit: ["It sits above the Ganga, north of the Mela area. Wear shoes you can slip off easily."],
    mapsQuery: "Nagvasuki Mandir, Daraganj, Prayagraj",
    // OSM node 11694433676 "Nagvasuki temple", Sangam Road (checked 2026-12-08 via Nominatim).
    coords: { lat: 25.45672, lng: 81.88347 },
    coordsSource: "osm",
    coordsChecked: false,
    faqs: [],
  },
];

export function getPlace(slug: string): Place | undefined {
  return places.find((p) => p.slug === slug);
}

export function placePath(slug: string): string {
  return `/places/${slug}`;
}

/** Google Maps directions to a place by NAME (never by our approximate coordinates). */
export function directionsUrl(place: Pick<Place, "mapsQuery">): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.mapsQuery)}`;
}

export const placesIntro = {
  title: "Sacred sites of the Sangam",
  metaTitle: `Places to Visit at Magh Mela ${melaEdition.year}, Prayagraj`,
  description:
    "The Triveni Sangam, ghats and temples to visit during the Magh Mela in Prayagraj: what each place is, why pilgrims go, and tips for visiting.",
  lead: "Most pilgrims combine their dip at the **Triveni Sangam** with a visit to **Bade Hanuman Mandir** and the **Akshayvat** beside the fort. These are the main ghats and temples around the Mela, with directions and tips.",
};
