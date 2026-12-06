/**
 * People pages: the pilgrims and visitors who come to the Mela. Accuracy and privacy rules:
 * see `people.ts`. Crowd figures only with a dated source; no Mela dates here.
 */
import type { PersonEntry } from "./people.ts";

export const pilgrimPeople: PersonEntry[] = [
  // ── Pilgrims ──────────────────────────────────────────────────────────────
  {
    slug: "pilgrims-and-yatris",
    kind: "community",
    group: "pilgrims",
    name: "Pilgrims and Yatris",
    nameHi: "तीर्थयात्री",
    summary: "The millions who come for a day or a few days to bathe at the Sangam: who they are, how they travel and what they do.",
    lead: "Most of the Mela's visitors are **yatris** (यात्री): pilgrims who come for a day or a few days to bathe at the Sangam, usually on one of the great **snan days**, and then go home. They come from the villages and towns of Uttar Pradesh, Bihar, Madhya Pradesh and beyond, by train, bus, tractor-trolley and on foot, often in family or village groups. Official counts run into crores over the season: the administration reported more than **2 crore** bathers on Maghi Purnima alone in 2026.",
    glance: {
      tradition: "Hindus of every region, caste and tradition; also many visitors of other faiths",
      whereAtMela: "At the ghats, on the roads and bridges, in the camps of their purohits and saints, at the temples",
      whenPresent: "Through the Mela; in the largest numbers on the main snan days",
      recognise: "Bundles on heads, family groups holding hands or a rope, brass lotas and cans for Ganga jal",
    },
    sections: [
      {
        id: "who-comes",
        heading: "Who comes, and why",
        blocks: [
          {
            type: "ul",
            items: [
              "**Village and family groups**: often led by an elder, travelling together and holding on to each other in the crowd.",
              "**Elderly pilgrims**: many come once or every year, for the merit of a bath at the Triveni in Magh.",
              "**Families with rites to perform**: pind daan, mundan, veni daan or a vow, usually with their [purohit](/people/prayagwals).",
              "**Devotees of a saint**: come for darshan and katha in their guru's camp.",
              "**Visitors to [Kalpvasi](/people/kalpvasis) relatives**: bringing supplies and checking on elders.",
            ],
          },
          {
            type: "p",
            text: "The biggest crowds come on [Mauni Amavasya](/snan-dates/mauni-amavasya), [Makar Sankranti](/snan-dates/makar-sankranti), [Basant Panchami](/snan-dates/basant-panchami) and [Maghi Purnima](/snan-dates/maghi-purnima). Crowd figures are the administration's estimates and are hard to verify.",
          },
        ],
      },
      {
        id: "a-pilgrims-day",
        heading: "A pilgrim's day",
        blocks: [
          {
            type: "ol",
            items: [
              "**Arrive** before dawn, often after a night on a train or bus, and walk from the station or parking to the ghats.",
              "**Bathe** at the Sangam or the nearest ghat, offering water to the sun; some take a boat to the confluence.",
              "**Rites**: sankalp, daan and other rites with a purohit; a lamp and flowers floated on the river.",
              "**Darshan** at the [Bade Hanuman Mandir](/places/bade-hanuman-mandir), the [Akshayvat](/places/akshayvat-patalpuri) and other temples.",
              "**A meal** at a bhandara or a stall, a visit to a saint's camp, and Ganga jal to take home.",
              "**Return**, often the same day, on foot to the station or bus stand.",
            ],
          },
        ],
      },
      {
        id: "plan",
        heading: "Planning your own visit",
        blocks: [
          {
            type: "p",
            text: "See [Journey to Prayagraj](/guides/getting-there) for trains, buses and snan-day diversions, the [Snan Parva Calendar](/snan-dates) for the bathing days, [Mela Etiquette & Packing](/guides/guidelines) for what to carry, and the [Safety Desk](/help) before you go.",
          },
        ],
      },
    ],
    etiquette: [
      "**Agree a meeting point** with your group before every bath, and keep elders and children between you.",
      "**Don't stop on bridges or in narrow lanes**; keep moving with the crowd.",
      "**Keep the river clean**: no plastic, no soap, no waste in the water.",
    ],
    faqs: [
      {
        q: "How many people come to the Magh Mela?",
        a: "The administration's estimates run into crores over the season. For 2026 it reported more than 2 crore bathers on Maghi Purnima alone. Such figures are estimates.",
      },
      {
        q: "Which is the most crowded day?",
        a: "Usually Mauni Amavasya, followed by Makar Sankranti, Basant Panchami and Maghi Purnima. See the Snan Parva Calendar.",
      },
    ],
    sources: [
      { label: "Magh Purnima 2026: about 2.10 crore devotees take a dip (Devdiscourse)", href: "https://www.devdiscourse.com/article/law-order/3789578-magh-purnima-around-210-crore-devotees-take-holy-dip-in-ganga-at-prayagraj" },
    ],
    related: [
      { label: "Snan Parva Calendar", href: "/snan-dates", description: "The great bathing days" },
      { label: "Journey to Prayagraj", href: "/guides/getting-there", description: "Rail, road and snan-day diversions" },
      { label: "Safety Desk", href: "/help", description: "Emergency numbers and lost-and-found" },
    ],
  },

  // ── Travellers ────────────────────────────────────────────────────────────
  {
    slug: "travellers-and-photographers",
    kind: "community",
    group: "pilgrims",
    name: "Travellers, Photographers and Researchers",
    nameHi: "पर्यटक, फ़ोटोग्राफ़र और शोधकर्ता",
    summary: "Visitors from India and abroad who come to see, photograph or study the Mela, and how to do it with respect.",
    lead: "Alongside the pilgrims come **travellers** from across India and the world, **photographers** and film crews, and **researchers** studying one of the largest religious gatherings on earth. They have a long history here: from [Xuanzang](/people/xuanzang) in the 7th century to [Mark Twain](/people/mark-twain) in 1896. They are welcome, and the Mela asks one thing of them: to remember that this is a place of worship, not a show.",
    glance: {
      tradition: "Visitors of every faith and none",
      whereAtMela: "At the ghats at dawn, in the akhara and saints' camps, in the tent city",
      whenPresent: "Through the Mela; most on snan days",
      recognise: "Cameras, guidebooks, and often a local guide",
    },
    sections: [
      {
        id: "photography",
        heading: "Photographing people with respect",
        blocks: [
          {
            type: "ul",
            items: [
              "**Ask first, every time.** A nod or a gesture at the camera is enough. If the answer is no, put the camera down.",
              "**Never photograph women bathing**, or anyone changing clothes, in grief or being tonsured.",
              "**Sadhus are not models.** Some ask for money for photos; others are offended by the camera. Don't pay for \"blessing\" shots on the road.",
              "**Don't use flash** during aarti or puja, and don't climb on platforms or boats to get a shot.",
              "**Drones** need permission from the authorities and are usually banned on snan days.",
              "**Publishing**: an identifiable face in a published or commercial photo needs that person's consent.",
            ],
          },
        ],
      },
      {
        id: "research",
        heading: "For researchers",
        blocks: [
          {
            type: "p",
            text: "Get written or recorded consent from the people you interview, tell them what the research is for and how long you will keep their data, and give them a way to withdraw. Don't record names or photos you don't need. Saints' camps and akharas have their own officers; ask permission at the camp office.",
          },
        ],
      },
      {
        id: "practical",
        heading: "Practical tips",
        blocks: [
          {
            type: "checklist",
            items: [
              "Dress modestly, covering shoulders and knees.",
              "Carry ID: hotels and camps ask for it.",
              "Dawn at the ghats is the best time for light and the calmest.",
              "Avoid the biggest snan days if crowds worry you.",
              "Use licensed boats and guides, and agree prices first.",
              "Read the Etiquette page before you go.",
            ],
          },
        ],
      },
    ],
    etiquette: [
      "**Treat the Mela as a place of worship**: quiet near rituals, shoes off where others do.",
      "**Ask before photographing anyone**, and respect a no.",
      "**Don't hand money to children** or to people who demand it for photos.",
    ],
    faqs: [
      {
        q: "Can foreigners visit the Magh Mela?",
        a: "Yes. Visitors of every faith are welcome. Dress modestly, carry your passport and visa, and follow the etiquette at the ghats and camps.",
      },
      {
        q: "Can I photograph Naga sadhus?",
        a: "Only with their permission. Ask first, and don't pay for photos on the road.",
      },
    ],
    sources: [{ label: "Following the Equator, full text (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/2895" }],
    related: [
      { label: "Mela Etiquette & Packing", href: "/guides/guidelines", description: "Customs to honour and what to carry" },
      { label: "Naga Sadhus", href: "/people/naga-sadhus", description: "Meeting them respectfully" },
      { label: "Mark Twain", href: "/people/mark-twain", description: "A traveller at the Mela in 1896" },
    ],
  },
];
