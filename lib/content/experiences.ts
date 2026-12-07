/**
 * Living Rituals: what a visitor can witness or take part in at the Magh Mela, with when,
 * where and how to do it respectfully. The meaning of each rite is on
 * /interests/rituals-practices; this page is the practical "things to do" view.
 * No fares, timings of named camps, or calendar dates typed in.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const experiencesGuide: Guide = {
  path: sections.experiences.href,
  trail: [],
  eyebrow: sections.experiences.label,
  title: "Living Rituals: 12 things to witness at the Magh Mela",
  metaTitle: `Things to Do at Magh Mela ${year}: 12 Rituals to Witness`,
  description:
    "Things to do at the Magh Mela, Prayagraj: a dawn dip at the Sangam, a boat to the confluence, aarti, katha, bhandara, akhara camps, deep daan and more, done with respect.",
  lead: "The Magh Mela is not a show put on for visitors; it is a living religious gathering that you are welcome to join with respect. The twelve experiences below are what most pilgrims and travellers remember: a **dawn dip at the Sangam**, a **boat to the confluence**, **evening aarti**, an afternoon of **katha** in a saint's pandal, a meal at a **bhandara**, and a walk through the **camps of the akharas and Kalpvasis**. For each one we say when to go, where, and how to do it well.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: officialSources },
  sections: [
    {
      id: "dawn-snan",
      heading: "1. Take a dawn dip at the Sangam",
      blocks: [
        {
          type: "p",
          text: "The **snan** (holy dip) is the heart of the Mela. Pilgrims walk to the river before sunrise, bathe inside the barricaded area, and offer water to the rising sun (**arghya**). On the great [snan days](/snan-dates) millions bathe; on ordinary days the ghats are calmer and better for a first visit.",
        },
        {
          type: "ul",
          items: [
            "**When:** before sunrise to mid-morning. Ordinary days are far easier than the main snan days.",
            "**How:** bathe close to the bank, inside the barricades, where the water police and divers are watching. Never go into deep water.",
            "**Bring:** a change of warm clothes, a towel and slippers. Dry off and warm up straight away.",
          ],
        },
      ],
    },
    {
      id: "boat-to-the-sangam",
      heading: "2. Take a boat to the point where the rivers meet",
      blocks: [
        {
          type: "p",
          text: "The exact point where the Ganga and the Yamuna meet lies out in the stream, where you can see the two rivers' different colours side by side. [Boatmen](/people/boatmen), mostly of the Nishad community, row pilgrims there from Saraswati Ghat, the fort side and other ghats. Many pilgrims bathe from platforms or boats at the confluence.",
        },
        {
          type: "ul",
          items: [
            "Use licensed boats only, **agree the fare before you board**, and wear the life jacket offered.",
            "Don't board an overloaded boat, and sit still while it moves.",
            "Early morning brings mist, gulls and soft light; midday is clearer for seeing the meeting of the waters.",
          ],
        },
      ],
    },
    {
      id: "feed-the-gulls",
      heading: "3. Watch the winter gulls over the water",
      blocks: [
        {
          type: "p",
          text: "Each winter, flocks of migratory **gulls** spend the season on the rivers at Prayagraj, and their wheeling flight around the boats is one of the Mela's best-known sights. Many pilgrims feed them from the boats.",
        },
        {
          type: "callout",
          tone: "info",
          text: "If you feed them, use plain grain sold for the purpose, not salty snacks or bread in plastic, and never throw the packets into the river.",
        },
      ],
    },
    {
      id: "aarti",
      heading: "4. Stand for the evening aarti",
      blocks: [
        {
          type: "p",
          text: "At dusk, lamps are raised to the river at the ghats and in many camps, with bells, conch shells and singing. It is the most photographed moment of the day, and one of the most moving. Arrive before sunset to find a place to stand, and keep the aisles clear.",
        },
      ],
    },
    {
      id: "deep-daan",
      heading: "5. Float a lamp on the river (deep daan)",
      blocks: [
        {
          type: "p",
          text: "Traders on the way to the ghats sell small leaf-cup lamps (**diyas**) with flowers. Pilgrims light them and set them on the water with a prayer, often in the evening. It is called **deep daan**, the gift of a lamp. Choose leaf or clay lamps over plastic, and place them gently from the bank inside the bathing area.",
        },
      ],
    },
    {
      id: "katha",
      heading: "6. Spend an afternoon at a katha",
      blocks: [
        {
          type: "p",
          text: "In hundreds of pandals, [kathavachaks](/people/kathavachaks) recite and explain the Ramcharitmanas, the Bhagavata and other texts, with music and stories. Kalpvasis sit for hours on straw and rugs. Anyone may join quietly at the back.",
        },
        {
          type: "ul",
          items: [
            "Take off your shoes where others do, sit on the floor, and keep your phone on silent.",
            "Most discourses are in Hindi. Even without the language, the music and the gathering are worth an hour.",
          ],
        },
      ],
    },
    {
      id: "bhandara",
      heading: "7. Share a meal at a bhandara",
      blocks: [
        {
          type: "p",
          text: "**Bhandaras** are free communal meals that camps, organisations and families serve as seva. Rows of people sit on the ground and are served on leaf plates. You are welcome; eat what you take, and leave a donation in the box only if there is one and you wish to.",
        },
      ],
    },
    {
      id: "akhara-camps",
      heading: "8. Walk through the camps of the saints",
      blocks: [
        {
          type: "p",
          text: "The camps of the [akharas](/discover/akharas), the [Dandi Bada](/people/dandi-sanyasis), the [Acharya Bada](/people/acharya-bada) and [Khak Chowk](/people/khak-chowk) are where the saints live for the month. Many hold open satsang and bhandara. At the yearly Magh Mela you will meet smaller camps than at the Kumbh, and fewer [Naga sadhus](/people/naga-sadhus).",
        },
        {
          type: "ul",
          items: [
            "Camps are homes and temples, not attractions. Enter only where others do, and dress modestly.",
            "**Ask before photographing anyone**, and accept a no.",
            "Never touch the sacred fire (dhuni), the flag or the deity.",
          ],
        },
      ],
    },
    {
      id: "kalpvasi-life",
      heading: "9. See how Kalpvasis live",
      blocks: [
        {
          type: "p",
          text: "Rows of simple tents belong to [Kalpvasis](/people/kalpvasis), mostly older householder couples who live by the river for the month of Magh, bathe daily, eat one meal and spend the day in prayer. Many keep a tulsi plant and barley sown on the first day at their tent door. Read [The Kalpvas Vow](/discover/kalpvas) before you go, and remember that these tents are private homes.",
        },
      ],
    },
    {
      id: "temples",
      heading: "10. Visit the temples by the Sangam",
      blocks: [
        {
          type: "p",
          text: "Most pilgrims visit the temple of the reclining Hanuman, [Bade Hanuman Mandir](/places/bade-hanuman-mandir), after their dip, and many go on to the [Akshayvat and Patalpuri](/places/akshayvat-patalpuri) inside the fort. See all the [Sacred Sites](/places) for more.",
        },
      ],
    },
    {
      id: "markets",
      heading: "11. Browse the Mela's markets",
      blocks: [
        {
          type: "p",
          text: "Every path to the Sangam is lined with [traders](/people/sangam-traders): marigolds and diyas, tilak painters, sindoor, bangles, rudraksha and tulsi beads, cans for carrying Ganga jal home, and stalls of tea and sweets. Agree prices before you buy, and carry small notes.",
        },
      ],
    },
    {
      id: "the-lit-city",
      heading: "12. See the tent city lit up at night",
      blocks: [
        {
          type: "p",
          text: "After dark the [Mela City](/discover/mela-city) glows with thousands of lights, decorated camp gates and the reflections on the river. Walk along the main roads or watch from a bridge, but keep moving with the crowd, and stay off closed bridges.",
        },
      ],
    },
    {
      id: "respect",
      heading: "Taking part with respect",
      blocks: [
        {
          type: "checklist",
          items: [
            "Ask before photographing people, especially while they bathe or pray",
            "Dress modestly and remove shoes where others do",
            "Keep the river clean: no soap, shampoo or plastic in the water",
            "Follow the police and loudspeaker instructions at once",
            "Don't fly drones: the Mela area is usually a no-drone zone without permission",
            "Avoid the busiest snan days if you are visiting for the first time",
          ],
        },
        {
          type: "p",
          text: "More in [Mela Etiquette & Packing](/guides/guidelines).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best thing to do at the Magh Mela?",
      a: "For most visitors: a dawn dip or a boat to the Sangam, the evening aarti, and an afternoon at a katha or bhandara in the camps. Go on an ordinary day if you can, not a main snan day.",
    },
    {
      q: "Can non-Hindus or foreigners take part?",
      a: "Yes. Visitors of every background are welcome to bathe, watch the aarti, sit at a katha and eat at a bhandara, as long as they are respectful of the people and the rites.",
    },
    {
      q: "Do I need a ticket for the Magh Mela?",
      a: "No. Entry to the Mela and bathing at the Sangam are free. You pay only for things like boats, stays and what you buy.",
    },
    {
      q: "Can I fly a drone at the Mela?",
      a: "Usually not without permission. The Mela area is normally a restricted zone for drones; follow the administration's rules.",
    },
  ],
  related: [
    { label: "Rituals & Practices", href: "/interests/rituals-practices", description: "What each rite means and how it is done" },
    { label: sections.snan.label, href: sections.snan.href, description: "The great bathing days" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Customs to honour and what to carry" },
    { label: sections.places.label, href: sections.places.href, description: "The Sangam, its ghats and temples" },
  ],
};
