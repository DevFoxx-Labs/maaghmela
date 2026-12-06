/**
 * `/people/titles`: a glossary of the titles, ranks and terms you hear at the Mela.
 * Accuracy rules: see `people.ts`. Titles differ between orders; say so rather than pick one.
 */
import { melaEdition } from "./edition.ts";
import { PEOPLE_PATH, PEOPLE_TITLES_PATH, peopleGeneralSources } from "./people.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const head = ["Term", "Hindi", "What it means"];

export const peopleTitlesGuide: Guide = {
  path: PEOPLE_TITLES_PATH,
  trail: [{ label: sections.people.label, href: PEOPLE_PATH }],
  eyebrow: "Glossary",
  title: "Titles and terms of the Mela",
  metaTitle: `Mahant, Mahamandaleshwar, Jagadguru: Mela Titles Explained`,
  description:
    "What Sant, Sadhu, Sanyasi, Bairagi, Mahant, Mahamandaleshwar, Jagadguru, Prayagwal and other titles mean, how to address saints, and the symbols they wear.",
  lead: `The Magh Mela has a language of its own. This glossary explains the **titles** of saints and their offices, the **kinds of ascetics**, the **people who serve pilgrims**, and the **symbols** you will see, from the danda to the tilak. Titles differ from one order to another, so treat these as general meanings, and ask in the camp if you are unsure. It is written for the Magh Mela ${melaEdition.year}, but holds good for any year.`,
  updated: "2026-12-06",
  factCheck: {
    checkedOn: null,
    sources: [
      ...peopleGeneralSources,
      { label: "Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Akhara" },
      { label: "Dashanami Sampradaya (Wikipedia)", href: "https://en.wikipedia.org/wiki/Dashanami_Sampradaya" },
      { label: "Tilaka (Wikipedia)", href: "https://en.wikipedia.org/wiki/Tilaka" },
    ],
  },
  sections: [
    {
      id: "kinds-of-ascetics",
      heading: "Kinds of holy people",
      blocks: [
        {
          type: "table",
          caption: "Kinds of holy people",
          head,
          rows: [
            ["**Sant**", "संत", "A saint or holy person in general, of any tradition. Also used for poet-saints such as Kabir and Tulsidas."],
            ["**Sadhu**", "साधु", "One who follows a spiritual discipline (sadhana); the everyday word for an ascetic. A woman ascetic is a **sadhvi**."],
            ["**Sanyasi**", "संन्यासी", "One who has formally renounced the world, usually in the Shaiva Dashnami order. A woman is a **sanyasini**."],
            ["**Bairagi**", "बैरागी", "A Vaishnava renunciant, \"free from attachment\", most often of the Ramanandi tradition. See [Khak Chowk](/people/khak-chowk)."],
            ["**Udasin**", "उदासीन", "An ascetic of the order traced to Sri Chand, son of Guru Nanak. See [Bada Udasin Akhara](/discover/akharas/bada-udasin-akhara)."],
            ["**Naga**", "नागा", "An ascetic of the akharas who has renounced even clothing. See [Naga sadhus](/people/naga-sadhus)."],
            ["**Dandi**", "दंडी", "A sanyasi of the Shankaracharya tradition who carries a sacred staff. See [Dandi sanyasis](/people/dandi-sanyasis)."],
            ["**Brahmachari**", "ब्रह्मचारी", "A celibate student or novice, often serving a guru before full initiation."],
            ["**Yogi**", "योगी", "One who practises yoga as a spiritual path; in some orders, a member of the Nath tradition."],
            ["**Kalpvasi**", "कल्पवासी", "A householder keeping the month-long vow by the Sangam. See [Kalpvasis](/people/kalpvasis)."],
          ],
        },
      ],
    },
    {
      id: "titles-and-offices",
      heading: "Titles and offices",
      blocks: [
        {
          type: "table",
          caption: "Titles and offices of saints",
          head,
          rows: [
            ["**Jagadguru**", "जगद्गुरु", "\"Teacher of the world\": the title of the heads of the great seats, such as the Shankaracharyas and the Vaishnava acharyas."],
            ["**Shankaracharya**", "शंकराचार्य", "Head of a math in the tradition of Adi Shankaracharya. See [Shankaracharyas](/people/shankaracharyas)."],
            ["**Acharya**", "आचार्य", "A teacher; in the Vaishnava traditions, the head of a sampradaya or seat. See [Acharya Bada](/people/acharya-bada)."],
            ["**Peethadhishwar**", "पीठाधीश्वर", "The head of a peeth (seat), such as a math or a temple lineage."],
            ["**Acharya Mahamandaleshwar**", "आचार्य महामंडलेश्वर", "The senior spiritual head of an akhara, who gives initiation."],
            ["**Mahamandaleshwar**", "महामंडलेश्वर", "A senior saint installed by an akhara, with disciples and ashrams of his or her own. **Mandaleshwar** is a rank below."],
            ["**Shri Mahant / Mahant**", "श्रीमहंत / महंत", "The head of an akhara's division, a math, a temple or a khalsa; also an administrative officer of an akhara."],
            ["**Thanapati**", "थानापति", "An akhara officer who keeps order in the camp and checks candidates for initiation."],
            ["**Kotwal**", "कोतवाल", "An akhara officer responsible for discipline and security in the camp."],
            ["**Pujari, Kothari, Bhandari**", "पुजारी, कोठारी, भंडारी", "The priest of the deity, the keeper of accounts, and the keeper of stores or the kitchen."],
            ["**Kathavachak**", "कथावाचक", "A storyteller who recites and explains the Ramayana, the Bhagavata or other scriptures."],
          ],
        },
        {
          type: "p",
          text: "Ranks and their exact duties differ between akharas. The [akharas overview](/discover/akharas#inside-an-akhara) explains how an akhara is organised.",
        },
      ],
    },
    {
      id: "people-who-serve",
      heading: "People who serve pilgrims",
      blocks: [
        {
          type: "table",
          caption: "People who serve pilgrims",
          head,
          rows: [
            ["**Prayagwal / Teerth purohit / Panda**", "प्रयागवाल / तीर्थ पुरोहित / पंडा", "The hereditary pilgrimage priests of Prayag. See [Prayagwals](/people/prayagwals)."],
            ["**Yajman**", "यजमान", "A family that a purohit serves; the relationship often passes down generations."],
            ["**Vahi / Pothi**", "बही / पोथी", "A purohit's register of the families he serves."],
            ["**Nishad / Mallah / Kewat**", "निषाद / मल्लाह / केवट", "The boat families of the river. See [Boatmen](/people/boatmen)."],
          ],
        },
      ],
    },
    {
      id: "symbols",
      heading: "Symbols you will see",
      blocks: [
        {
          type: "table",
          caption: "Symbols worn and kept by saints",
          head,
          rows: [
            ["**Danda**", "दंड", "The sacred staff of a Dandi sanyasi. Never touch it."],
            ["**Dhuni**", "धूनी", "The sacred fire kept burning in a sadhu's camp. Never touch or step over it."],
            ["**Jata**", "जटा", "Long matted hair, a sign of renunciation, in the likeness of Shiva."],
            ["**Vibhuti / Bhasma**", "विभूति / भस्म", "Sacred ash, smeared on the body by Shaiva ascetics."],
            ["**Tripundra**", "त्रिपुंड्र", "Three horizontal lines of ash on the forehead: the Shaiva mark."],
            ["**Urdhva pundra**", "ऊर्ध्व पुंड्र", "The vertical Vaishnava tilak, a U or Y shape, often with a red or yellow line in the middle."],
            ["**Rudraksha**", "रुद्राक्ष", "Seeds worn as beads, sacred to Shiva."],
            ["**Tulsi kanthi**", "तुलसी कंठी", "A necklace of tulsi (holy basil) beads, worn by Vaishnavas."],
            ["**Kamandal**", "कमंडल", "A water pot carried by ascetics."],
            ["**Dharma dhwaja**", "धर्म ध्वजा", "The sacred flag of an akhara, raised when its camp opens."],
            ["**Nishan**", "निशान", "A Prayagwal family's flag or emblem on a tall pole, so its pilgrims can find it."],
          ],
        },
      ],
    },
    {
      id: "how-to-address",
      heading: "How to address and greet",
      blocks: [
        {
          type: "ul",
          items: [
            "**Maharaj ji** or **Swami ji** is a respectful way to address any male ascetic; **Mata ji** for a woman ascetic; **Guru ji** for your own teacher or a purohit.",
            "**Om Namo Narayanaya** is the traditional greeting to a sanyasi of the Dashnami order.",
            "**Jai Siya Ram**, **Sitaram** or **Jai Shri Ram** in Vaishnava bairagi camps; **Radhe Radhe** among devotees of Krishna.",
            "**Hari Om** and **Har Har Mahadev** are heard everywhere.",
            "**Bow with folded hands.** Touching a saint's feet is a personal choice; never touch a Dandi Swami or his danda.",
          ],
        },
      ],
    },
    {
      id: "camps-and-gatherings",
      heading: "Camps and gatherings",
      blocks: [
        {
          type: "table",
          caption: "Camps and gatherings",
          head,
          rows: [
            ["**Akhara**", "अखाड़ा", "A monastic order of ascetics. See [The Akharas](/discover/akharas)."],
            ["**Bada**", "बाड़ा", "An enclosure; a block of camps that belong together, as in Dandi Bada and Acharya Bada."],
            ["**Khalsa**", "खालसा", "A group of Vaishnava sadhus under a mahant (not the Sikh Khalsa)."],
            ["**Shivir / Pandal**", "शिविर / पंडाल", "A camp, and the large tent where discourses and kirtan are held."],
            ["**Satsang / Pravachan / Katha**", "सत्संग / प्रवचन / कथा", "Gathering with saints; a discourse; a recited sacred story."],
            ["**Bhandara**", "भंडारा", "A free communal meal offered to saints and pilgrims."],
            ["**Diksha**", "दीक्षा", "Initiation by a guru."],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a Mahant and a Mahamandaleshwar?",
      a: "A Mahant heads a division, math, temple or khalsa, or is an administrative officer of an akhara. A Mahamandaleshwar is a senior saint installed by an akhara as a spiritual teacher, usually with his or her own disciples and ashrams.",
    },
    {
      q: "What is the difference between a sanyasi and a bairagi?",
      a: "Both are renunciants. Sanyasi usually means a Shaiva renunciant of Adi Shankaracharya's Dashnami order; bairagi means a Vaishnava renunciant, most often of the Ramanandi tradition.",
    },
    {
      q: "How should I greet a sadhu?",
      a: "Fold your hands and bow. 'Om Namo Narayanaya' is the traditional greeting to Dashnami sanyasis, and 'Jai Siya Ram' in Vaishnava camps. Maharaj ji is a respectful form of address.",
    },
  ],
  related: [
    { label: sections.people.label, href: PEOPLE_PATH, description: "Who's who at the Magh Mela" },
    { label: "The Akharas", href: "/discover/akharas", description: "The 13 orders of ascetics" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Customs to honour at the Mela" },
  ],
};
