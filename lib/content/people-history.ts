/**
 * People pages: figures of the past who shaped or described the Mela at Prayag.
 * Accuracy rules: see `people.ts`. In addition:
 * - Every page says how sure we are (`history.certainty`): scripture/tradition is described as
 *   what the texts say, never as historical fact.
 * - Years that sources disagree on are given with "sources differ".
 * - Quotations only from public-domain texts (Tulsidas, Twain), kept short.
 * - Only the dead: no living person is a historical page.
 */
import type { PersonEntry } from "./people.ts";

const wiki = (title: string, label = title.replaceAll("_", " ")) => ({
  label: `${label} (Wikipedia)`,
  href: `https://en.wikipedia.org/wiki/${title}`,
});

export const historyPeople: PersonEntry[] = [
  // ── Bharadwaj ─────────────────────────────────────────────────────────────
  {
    slug: "bharadwaj",
    kind: "historical",
    group: "history",
    name: "Rishi Bharadwaj",
    nameHi: "ऋषि भरद्वाज",
    summary: "The Vedic sage whose ashram at Prayag hosted Rama, and where, in the Ramcharitmanas, sages gather every Magh.",
    lead: "**Rishi Bharadwaj** (ऋषि भरद्वाज) is one of the great sages of the Vedic tradition, counted among the **Saptarishi** (seven sages) and credited with many hymns of the Rigveda. In the Ramayana his **ashram stands at Prayag**, near the meeting of the rivers, and Rama, Sita and Lakshmana stay there on their way into exile. In Tulsidas's Ramcharitmanas, sages gather at his ashram **every year in the month of Magh**, which makes him the presiding sage of the Magh Mela in popular memory.",
    history: {
      alsoKnownAs: "Bharadvaja",
      lived: "Vedic age (tradition)",
      connection: "His ashram at Prayag, where the Ramayana's sages gather and Rama stays on the way into exile",
      knownFrom: "The Rigveda, the Valmiki Ramayana (Ayodhya Kanda) and Tulsidas's Ramcharitmanas (Bal Kand)",
      certainty: "scripture",
      sortYear: -1500,
      when: "Vedic age",
      reference: "https://en.wikipedia.org/wiki/Bharadwaja",
    },
    sections: [
      {
        id: "in-the-ramayana",
        heading: "In the Ramayana",
        blocks: [
          {
            type: "p",
            text: "In the **Valmiki Ramayana**, Rama, Sita and Lakshmana reach Prayag soon after leaving Ayodhya and spend a night at Bharadwaj's ashram near the confluence. The sage welcomes them and advises them to go on to **Chitrakoot**. Later, when Bharata follows with the army and the people of Ayodhya to bring Rama back, Bharadwaj receives them all with a miraculous feast.",
          },
        ],
      },
      {
        id: "in-the-ramcharitmanas",
        heading: "In the Ramcharitmanas: the sages of Magh",
        blocks: [
          {
            type: "p",
            text: "Tulsidas opens a key frame of the **Ramcharitmanas** at Bharadwaj's ashram. Every Magh, he writes, when the sun enters Capricorn, everyone comes to Prayag, the king of tirthas; the sages bathe at the Triveni, stay at Bharadwaj's ashram and talk of God. When the month ends and the others leave, the sage **Yajnavalkya** stays on, and at Bharadwaj's request tells him the story of Rama, the story the poem then unfolds.",
          },
          {
            type: "p",
            text: "This picture of saints gathering for the month of Magh, bathing daily and spending their days in holy discourse, is the ideal that [Kalpvasis](/people/kalpvasis) and the saints' camps of the Magh Mela still follow. See [Tulsidas](/people/tulsidas) for the verse itself.",
          },
        ],
      },
      {
        id: "in-prayagraj-today",
        heading: "In Prayagraj today",
        blocks: [
          {
            type: "p",
            text: "A **Bharadwaj Ashram** temple complex stands in the Colonelganj area of Prayagraj, a few kilometres north of the Sangam, and is visited by many pilgrims during the Mela. Tradition identifies it with the sage's ashram; the river has moved over the centuries, and in the Ramayana the ashram is near the confluence.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Why is Rishi Bharadwaj linked to the Magh Mela?",
        a: "In Tulsidas's Ramcharitmanas, sages gather at Bharadwaj's ashram in Prayag every year in the month of Magh, bathe at the Triveni and spend the month in holy discourse, as Kalpvasis do today.",
      },
      {
        q: "Where is Bharadwaj Ashram in Prayagraj?",
        a: "In the Colonelganj area, a few kilometres north of the Sangam. Tradition identifies it with the sage's ashram.",
      },
    ],
    sources: [wiki("Bharadwaja"), wiki("Ramcharitmanas")],
    related: [
      { label: "Goswami Tulsidas", href: "/people/tulsidas", description: "The poet of the Magh Mela verse" },
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "Who keep the month of Magh by the Sangam today" },
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "The meeting of the rivers" },
    ],
  },

  // ── Harshavardhana ────────────────────────────────────────────────────────
  {
    slug: "harshavardhana",
    kind: "historical",
    group: "history",
    name: "Harshavardhana",
    nameHi: "हर्षवर्धन",
    summary: "The 7th-century emperor who gave away his treasury at Prayag every five years, in the oldest eyewitness account of a great gathering there.",
    lead: "**Harshavardhana** (हर्षवर्धन), or **Harsha**, ruled much of north India from Kannauj between about 606 and 647 CE. Every five years he held a great assembly of giving at **Prayag**, on the sands where the rivers meet, at which he gave away his accumulated wealth to monks, Brahmins, ascetics and the poor of every faith. The Chinese pilgrim [Xuanzang](/people/xuanzang) saw one of these assemblies, around 643 CE, and his description is the **oldest eyewitness account** of a great religious gathering at the Sangam.",
    history: {
      alsoKnownAs: "Harsha, Shiladitya",
      lived: "c. 590–647 CE; ruled c. 606–647",
      connection: "Held a five-yearly assembly of giving (often called the Maha Moksha Parishad) at the confluence",
      knownFrom: "Xuanzang's travel record and biography; Banabhatta's Harshacharita",
      certainty: "history",
      sortYear: 643,
      when: "c. 643 CE",
      reference: "https://en.wikipedia.org/wiki/Harsha",
    },
    sections: [
      {
        id: "the-assembly",
        heading: "The assembly of giving at Prayag",
        blocks: [
          {
            type: "p",
            text: "According to Xuanzang, Harsha (whom he calls **Shiladitya**) held this assembly once every five years on the broad sands at the confluence, and the one Xuanzang attended was the **sixth** of his reign. Accounts say it lasted about **75 days**, that images of the **Buddha, Surya and Shiva** were worshipped on successive days, and that the king gave away everything in his treasury, down to his own jewels and robes, before borrowing a plain garment from his sister **Rajyashri**. His vassals then refilled the treasury.",
          },
          {
            type: "p",
            text: "Indian textbooks often call it the **Maha Moksha Parishad**. Xuanzang's sources describe it as an assembly of charity rather than of debate, and Harsha gave to followers of all faiths, not only Buddhists.",
          },
        ],
      },
      {
        id: "and-the-mela",
        heading: "Was this the first Kumbh?",
        blocks: [
          {
            type: "p",
            text: "Harsha's assembly is often called the first recorded Kumbh Mela. Historians are more careful: it shows that great gatherings for bathing and giving were held at the confluence in the 7th century, but there is **no evidence that Harsha founded the Kumbh**, and records of a twelve-year Kumbh cycle at Prayag appear only in the 19th century. The tradition of **daan** (giving) at the Sangam, which Harsha practised on an imperial scale, is still at the heart of every Magh Mela.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Did Harshavardhana start the Kumbh Mela?",
        a: "There is no evidence for that. His five-yearly assembly at Prayag, described by Xuanzang around 643 CE, is the oldest eyewitness account of a great gathering at the Sangam, but the twelve-year Kumbh cycle is recorded at Prayag only from the 19th century.",
      },
      {
        q: "What was the Maha Moksha Parishad?",
        a: "The name usually given to Harsha's five-yearly assembly at Prayag, at which he gave away his wealth to people of all faiths.",
      },
    ],
    sources: [
      wiki("Harsha"),
      { label: "Harshavardhana (Indian Culture portal, Government of India)", href: "https://www.indianculture.gov.in/legendary-figures-of-india/kings-and-queens/title=Harshavardhana/nid=3002146" },
    ],
    related: [
      { label: "Xuanzang", href: "/people/xuanzang", description: "The Chinese pilgrim who saw the assembly" },
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the assembly was held" },
      { label: "Akbar", href: "/people/akbar", description: "Another emperor who left his mark on Prayag" },
    ],
  },

  // ── Xuanzang ──────────────────────────────────────────────────────────────
  {
    slug: "xuanzang",
    kind: "historical",
    group: "history",
    name: "Xuanzang (Hiuen Tsang)",
    nameHi: "ह्वेनसांग",
    summary: "The Chinese Buddhist pilgrim who visited Prayag around 643 CE and left the oldest eyewitness description of pilgrims bathing at the confluence.",
    lead: "**Xuanzang** (ह्वेनसांग, also written **Hiuen Tsang**), 602–664 CE, was a Chinese Buddhist monk who travelled across India between 629 and 645 to study and collect Buddhist texts. His record of the journey describes **Prayag** (which he calls *Po-lo-ye-kia*) and the great assembly of giving held there by King [Harshavardhana](/people/harshavardhana). It also notes that crowds bathed at the confluence of the two rivers to wash away their sins. This is the **oldest eyewitness description** of a gathering of pilgrims at the Sangam.",
    history: {
      alsoKnownAs: "Hiuen Tsang, Yuan Chwang",
      lived: "602–664 CE; in India 629–645",
      connection: "Described Prayag, Harsha's assembly of giving and pilgrims bathing at the confluence",
      knownFrom: "His travel record, the Great Tang Records on the Western Regions, and his biography",
      certainty: "history",
      sortYear: 644,
      when: "c. 643–644 CE",
      reference: "https://en.wikipedia.org/wiki/Xuanzang",
    },
    sections: [
      {
        id: "what-he-saw",
        heading: "What he saw at Prayag",
        blocks: [
          {
            type: "ul",
            items: [
              "**A great charity ground** on the sands between the rivers, where kings had given gifts since ancient times, and where Harsha now gave away his wealth every five years.",
              "**Bathing at the confluence**: many hundreds of people bathed where the two rivers meet, believing it washed away their sins.",
              "**Ascetic practices** at the confluence, including fasting and extreme austerities, which he describes with a Buddhist monk's mix of curiosity and disapproval.",
              "**Temples and a sacred tree** in the town, which later writers connect with the **Akshayvat**.",
            ],
          },
          {
            type: "p",
            text: "Sources differ on whether he was at Prayag in **643 or 644 CE**. His account is a traveller's record, written down after his return to China, and translations differ in detail, but it is accepted as a genuine eyewitness description.",
          },
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why it matters",
        blocks: [
          {
            type: "p",
            text: "Xuanzang's account shows that, nearly fourteen centuries ago, Prayag was already a place where people came in great numbers to **bathe at the confluence and to give**: the two acts that still define the Magh Mela. Some scholars call it the earliest surviving account of the Kumbh Mela or its forerunner; others note that it describes a royal assembly rather than the Mela as we know it.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "What did Xuanzang write about Prayag?",
        a: "He described Harsha's five-yearly assembly of giving on the sands at the confluence, and noted that many people bathed where the two rivers meet to wash away their sins.",
      },
      {
        q: "Are Xuanzang and Hiuen Tsang the same person?",
        a: "Yes. Hiuen Tsang and Yuan Chwang are older spellings of the same Chinese name.",
      },
    ],
    sources: [wiki("Xuanzang"), wiki("Great_Tang_Records_on_the_Western_Regions")],
    related: [
      { label: "Harshavardhana", href: "/people/harshavardhana", description: "The emperor whose assembly he saw" },
      { label: "Akshayvat and Patalpuri", href: "/places/akshayvat-patalpuri", description: "The undying banyan of Prayag" },
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the pilgrims bathed" },
    ],
  },

  // ── Chaitanya Mahaprabhu ──────────────────────────────────────────────────
  {
    slug: "chaitanya-mahaprabhu",
    kind: "historical",
    group: "history",
    name: "Chaitanya Mahaprabhu",
    nameHi: "चैतन्य महाप्रभु",
    summary: "The Bengali saint of Krishna-bhakti who bathed at the Magh Mela in Prayag and taught Rupa Goswami there for ten days.",
    lead: "**Chaitanya Mahaprabhu** (चैतन्य महाप्रभु), 1486–1534, was the saint of Bengal whose ecstatic devotion to Krishna gave rise to the **Gaudiya Vaishnava** tradition. On his journeys to and from Vrindavan he stopped at **Prayag**, and his Bengali biography, the *Chaitanya Charitamrita*, records a visit at the time of the **Magh Mela**, with a bath on **Makar Sankranti**. It also tells how he taught his disciple **Rupa Goswami** at Prayag for ten days, teachings that shaped one of the great traditions of Indian devotion.",
    history: {
      lived: "1486–1534",
      connection: "Bathed at the Magh Mela and taught Rupa Goswami at Prayag",
      knownFrom: "The Chaitanya Charitamrita and other Bengali biographies",
      certainty: "history",
      sortYear: 1514,
      when: "1514–1516",
      reference: "https://en.wikipedia.org/wiki/Chaitanya_Mahaprabhu",
    },
    sections: [
      {
        id: "at-prayag",
        heading: "At Prayag",
        blocks: [
          {
            type: "p",
            text: "Historians cite the *Chaitanya Charitamrita* as evidence that, in the early 16th century, the great gathering at Prayag was a **yearly Magh Mela**, not a twelve-year Kumbh: it describes Chaitanya bathing at the confluence on Makar Sankranti. Sources give **1514** for this visit.",
          },
          {
            type: "p",
            text: "The same biography describes how, on his way back from Vrindavan, crowds followed him to the temple of **Bindu Madhav** at Prayag, and how **Rupa Goswami** came to meet him there. For **ten days** by the river, Chaitanya taught Rupa the principles of **bhakti**, devotional love for Krishna, which Rupa later set out in his *Bhakti-rasamrita-sindhu*. Sources date this meeting to about **1516**.",
          },
        ],
      },
      {
        id: "legacy",
        heading: "His legacy at the Mela",
        blocks: [
          {
            type: "p",
            text: "The Gaudiya Vaishnava tradition he founded, including today's ISKCON and many maths of Bengal and Vrindavan, sets up camps at the Magh Mela and the Kumbh, with continuous **kirtan** (the chanting of Krishna's names) that Chaitanya made central to worship. See [Acharya Bada](/people/acharya-bada) for the Vaishnava camps.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Did Chaitanya Mahaprabhu visit the Kumbh Mela?",
        a: "His biography describes a visit to Prayag at the yearly Magh Mela, with a bath on Makar Sankranti (sources give 1514). Historians cite it as evidence that the mela at Prayag was then yearly.",
      },
      {
        q: "What happened between Chaitanya and Rupa Goswami at Prayag?",
        a: "According to the Chaitanya Charitamrita, Chaitanya taught Rupa Goswami the principles of devotion for ten days at Prayag, around 1516.",
      },
    ],
    sources: [
      wiki("Chaitanya_Mahaprabhu"),
      { label: "Chaitanya Charitamrita, Madhya-lila 19 (Vedabase)", href: "https://vedabase.io/en/library/cc/madhya/19/" },
    ],
    related: [
      { label: "Acharya Bada", href: "/people/acharya-bada", description: "The camps of the Vaishnava traditions" },
      { label: "Makar Sankranti", href: "/snan-dates/makar-sankranti", description: "The bathing day of his visit" },
      { label: "Goswami Tulsidas", href: "/people/tulsidas", description: "Another 16th-century witness to the yearly Mela" },
    ],
  },

  // ── Tulsidas ──────────────────────────────────────────────────────────────
  {
    slug: "tulsidas",
    kind: "historical",
    group: "history",
    name: "Goswami Tulsidas",
    nameHi: "गोस्वामी तुलसीदास",
    summary: "The poet of the Ramcharitmanas, whose verse about the sun entering Capricorn in Magh is the best-known line about the Magh Mela.",
    lead: "**Goswami Tulsidas** (गोस्वामी तुलसीदास), the 16th-century poet-saint, wrote the **Ramcharitmanas**, the Hindi retelling of the Ramayana that is recited in every Mela camp. In it he describes Prayag in the month of Magh, when **everyone comes to the king of tirthas** and gods, men and all beings bathe at the Triveni. It is the most quoted description of the Magh Mela, and one of the earliest in an Indian language, and it describes the Mela as **yearly**.",
    history: {
      lived: "c. 1532–1623 (birth year: sources differ)",
      connection: "Described the yearly gathering at Prayag in Magh in the Ramcharitmanas",
      knownFrom: "The Ramcharitmanas (Bal Kand), begun around 1574",
      certainty: "history",
      sortYear: 1574,
      when: "c. 1574",
      reference: "https://en.wikipedia.org/wiki/Tulsidas",
    },
    sections: [
      {
        id: "the-verse",
        heading: "The verse",
        blocks: [
          {
            type: "callout",
            tone: "info",
            title: "Ramcharitmanas, Bal Kand",
            text: "माघ मकरगत रबि जब होई। तीरथपतिहि आव सब कोई॥ देव दनुज किंनर नर श्रेनीं। सादर मज्जहिं सकल त्रिबेनीं॥",
          },
          {
            type: "p",
            text: "In plain words: **when the sun enters Capricorn in the month of Magh, everyone comes to the king of tirthas** (Prayag). **Gods, demons, kinnars and humans in their ranks all bathe in the Triveni with reverence.** The lines that follow describe them worshipping Madhav, touching the **Akshayvat**, and the sages staying on at [Bharadwaj's](/people/bharadwaj) ashram for the month.",
          },
          {
            type: "p",
            text: "Every element of today's Magh Mela is there: the timing by the sun's entry into Makar, the bath at the Triveni, the visit to the Akshayvat and the month-long stay of the devout. Historians cite the verse as evidence that, in Tulsidas's time, the mela at Prayag was **annual**; the Ramcharitmanas does not mention a twelve-year cycle.",
          },
        ],
      },
      {
        id: "life",
        heading: "Life and work",
        blocks: [
          {
            type: "p",
            text: "Tulsidas is usually said to have been born at **Rajapur** on the Yamuna, in what is now Chitrakoot district, not far from Prayag; another tradition says Soron. He spent much of his life in **Varanasi** and **Ayodhya**, and began the Ramcharitmanas around **1574**. He also wrote the *Hanuman Chalisa* (traditionally attributed to him), the *Vinaya Patrika* and the *Kavitavali*.",
          },
          {
            type: "p",
            text: "His Ramcharitmanas is recited continuously in many Mela camps, above all in [Khak Chowk](/people/khak-chowk) and the Vaishnava camps, and its katha is a daily part of a [Kalpvasi's](/people/kalpvasis) month.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "What does 'Magh makargat ravi jab hoi' mean?",
        a: "It is from Tulsidas's Ramcharitmanas: 'When the sun enters Capricorn in the month of Magh, everyone comes to the king of tirthas (Prayag).' It is the best-known line about the Magh Mela.",
      },
      {
        q: "Does the Ramcharitmanas mention the Kumbh Mela?",
        a: "It describes the yearly gathering at Prayag in Magh, but does not mention a twelve-year cycle.",
      },
    ],
    sources: [wiki("Tulsidas"), wiki("Ramcharitmanas")],
    related: [
      { label: "Rishi Bharadwaj", href: "/people/bharadwaj", description: "The sage at whose ashram the Manas is told" },
      { label: "Akshayvat and Patalpuri", href: "/places/akshayvat-patalpuri", description: "The undying banyan in the verse" },
      { label: "Makar Sankranti", href: "/snan-dates/makar-sankranti", description: "When the sun enters Capricorn" },
    ],
  },

  // ── Akbar ─────────────────────────────────────────────────────────────────
  {
    slug: "akbar",
    kind: "historical",
    group: "history",
    name: "Akbar",
    nameHi: "अकबर",
    summary: "The Mughal emperor who built the fort at the Sangam around the Akshayvat in 1583 and gave Prayag the name Ilahabas.",
    lead: "**Akbar** (अकबर), Mughal emperor from 1556 to 1605, laid the foundations of a new imperial city at **Prayag in 1583** and called it **Ilahabas**, the name that later became Allahabad. Its centrepiece was a great **fort** on the bank of the Yamuna at the confluence, built around the sacred **Akshayvat** and the underground **Patalpuri** temple. Records from his reign also show the **yearly Magh Mela** in full swing.",
    history: {
      lived: "1542–1605; emperor 1556–1605",
      connection: "Founded Ilahabas at Prayag (1583) and built the fort at the Sangam around the Akshayvat",
      knownFrom: "Abu'l Fazl's Akbarnama and Ain-i-Akbari, Badauni, Nizamuddin's Tabaqat-i-Akbari, inscriptions",
      certainty: "history",
      sortYear: 1583,
      when: "1583",
      reference: "https://en.wikipedia.org/wiki/Akbar",
    },
    sections: [
      {
        id: "the-fort",
        heading: "The fort at the Sangam",
        blocks: [
          {
            type: "p",
            text: "Abu'l Fazl, Akbar's chronicler, records that the emperor laid the foundation of **Ilahabas** at Prayag in **November 1583**. The fort was built on the north bank of the Yamuna just above its meeting with the Ganga, for its commanding position over both rivers. It became the seat of a new province and was later the court of Akbar's rebel son **Salim**, the future Jahangir.",
          },
          {
            type: "p",
            text: "The fort encloses the **Akshayvat**, the \"undying banyan\" that pilgrims have honoured for centuries, and the underground **Patalpuri** temple. Much of the fort is still used by the Army, but pilgrims can reach the Akshayvat and Patalpuri through a separate entrance. The fort also holds the **Ashoka pillar** (see below). Read more on [Akshayvat and Patalpuri](/places/akshayvat-patalpuri).",
          },
          {
            type: "p",
            text: "The name **Ilahabas** (\"abode of God\") later became **Ilahabad** and, under British rule, **Allahabad**. In 2018 the city was renamed **Prayagraj**.",
          },
        ],
      },
      {
        id: "the-mela-in-akbars-time",
        heading: "The Magh Mela in Akbar's time",
        blocks: [
          {
            type: "ul",
            items: [
              "**Birbal's inscription**: Akbar's courtier Raja **Birbal** had his pilgrimage to \"Tirth Raj Prayag\" in the month of **Magha** carved on the ancient Ashoka pillar, around 1575. It is a rare dated record of a Magh pilgrimage.",
              "**Tabaqat-i-Akbari** (1590s): Nizamuddin Ahmad writes that after the harvest, Hindus came to the Sangam in such numbers that the land could hardly hold them, and describes the gathering as yearly.",
              "**Ain-i-Akbari**: Abu'l Fazl notes that Prayag is held especially holy in the month of Magh.",
            ],
          },
          {
            type: "p",
            text: "Akbar is also remembered for abolishing the tax on Hindu pilgrims across his empire early in his reign (1563), which later rulers did not always keep.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Who built the fort at the Sangam in Prayagraj?",
        a: "The Mughal emperor Akbar, who founded the city of Ilahabas there in 1583. The fort encloses the Akshayvat and the Patalpuri temple.",
      },
      {
        q: "How did Prayag get the name Allahabad?",
        a: "Akbar named his new city Ilahabas (abode of God). It became Ilahabad and then Allahabad; in 2018 the city was renamed Prayagraj.",
      },
    ],
    sources: [wiki("Allahabad_Fort"), wiki("Allahabad_Pillar"), wiki("Timeline_of_Prayagraj")],
    related: [
      { label: "Akshayvat and Patalpuri", href: "/places/akshayvat-patalpuri", description: "The sacred banyan inside the fort" },
      { label: "Bade Hanuman Mandir", href: "/places/bade-hanuman-mandir", description: "The reclining Hanuman beside the fort" },
      { label: "Goswami Tulsidas", href: "/people/tulsidas", description: "His contemporary, who wrote of the Mela in Magh" },
    ],
  },

  // ── Mark Twain ────────────────────────────────────────────────────────────
  {
    slug: "mark-twain",
    kind: "historical",
    group: "history",
    name: "Mark Twain",
    nameHi: "मार्क ट्वेन",
    summary: "The American writer who saw the Magh Mela from the ramparts of the fort in 1896 and wrote about the faith of its pilgrims.",
    lead: "**Mark Twain** (मार्क ट्वेन), the American author of *Tom Sawyer* and *Huckleberry Finn*, reached Allahabad in **early February 1896** on a lecture tour around the world. From the ramparts of the fort he saw the tent city on the sands and the crowds bathing at the confluence, and in his travel book ***Following the Equator*** (1897) he wrote one of the best-known foreign descriptions of the Mela, marvelling at the faith of pilgrims who had walked for months to bathe there.",
    history: {
      alsoKnownAs: "Samuel Langhorne Clemens",
      lived: "1835–1910",
      connection: "Saw the 1896 Magh Mela at Allahabad and described it in Following the Equator",
      knownFrom: "Following the Equator (1897), his notebooks and letters",
      certainty: "history",
      sortYear: 1896,
      when: "1896",
      reference: "https://en.wikipedia.org/wiki/Mark_Twain",
    },
    sections: [
      {
        id: "what-he-saw",
        heading: "What he saw",
        blocks: [
          {
            type: "p",
            text: "Twain drove out to the fort and found the roads crowded with pilgrims of both sexes going to the fair \"at the junction of the sacred rivers, the Ganges and the Jumna\". From the ramparts he saw \"the pale blue Jumna\" meeting \"the muddy Ganges\", and on the curved spit of sand between them, \"towns of tents\" with \"a multitude of fluttering pennons, and a mighty swarm of pilgrims\": crowds bathing and praying, sick pilgrims brought in palanquins, and ash-covered ascetics.",
          },
          {
            type: "p",
            text: "What struck him most was their faith. He wrote that it was wonderful, \"the power of a faith like that\", that could make multitudes of the old and weak and the young and frail undertake such journeys and \"endure the resultant miseries without repining\". He also repeated what he was told: that about **two million** people came to the fair every year, and that **every twelfth year** drew far more.",
          },
        ],
      },
      {
        id: "magh-or-kumbh",
        heading: "Magh Mela, not Kumbh",
        blocks: [
          {
            type: "p",
            text: "Some writers say Twain saw a Kumbh Mela. The Kumbh years at Prayag around his visit were **1894 and 1906**, so in 1896 what he saw was the **yearly Magh Mela**, which already filled the sands with tents. His remark that every twelfth year drew larger crowds shows that the Kumbh cycle was well known by then.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Did Mark Twain visit the Kumbh Mela?",
        a: "He visited Allahabad in February 1896 and saw the Mela at the Sangam. Since the Prayag Kumbh years were 1894 and 1906, it was the yearly Magh Mela.",
      },
      {
        q: "In which book did Mark Twain write about the Mela?",
        a: "In Following the Equator (1897), his account of his 1895–96 lecture tour around the world.",
      },
    ],
    sources: [
      wiki("Following_the_Equator"),
      { label: "Following the Equator, full text (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/2895" },
      { label: "Twain in Allahabad, 1896 (Mark Twain's Geography)", href: "https://twainsgeography.com/chapter/allahabad" },
    ],
    related: [
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "The meeting of the blue and the yellow rivers" },
      { label: "Akbar", href: "/people/akbar", description: "Who built the fort Twain looked out from" },
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "The pilgrims who stay for the month" },
    ],
  },

  // ── Madan Mohan Malaviya ──────────────────────────────────────────────────
  {
    slug: "madan-mohan-malaviya",
    kind: "historical",
    group: "history",
    name: "Madan Mohan Malaviya",
    nameHi: "महामना मदन मोहन मालवीय",
    summary: "Prayagraj's own freedom fighter and founder of Banaras Hindu University, who led a satyagraha at the Sangam in 1924.",
    lead: "**Pandit Madan Mohan Malaviya** (महामना मदन मोहन मालवीय), 1861–1946, was born and died in **Allahabad** (Prayagraj). A scholar, lawyer, journalist and four-time president of the Indian National Congress, he founded **Banaras Hindu University** in 1916, and in 2015 he was awarded the **Bharat Ratna**. A devout Hindu, he was closely bound up with the Sangam, and in **1924** he led a **satyagraha at the Sangam** that Jawaharlal Nehru later described in his autobiography.",
    history: {
      alsoKnownAs: "Mahamana",
      lived: "1861–1946",
      connection: "Born in Allahabad; led a satyagraha at the Sangam in 1924",
      knownFrom: "His biographies and the Malaviya Mission's chronology; Nehru's An Autobiography (1936)",
      certainty: "history",
      sortYear: 1924,
      when: "1924",
      reference: "https://en.wikipedia.org/wiki/Madan_Mohan_Malaviya",
    },
    sections: [
      {
        id: "satyagraha",
        heading: "The 1924 satyagraha at the Sangam",
        blocks: [
          {
            type: "p",
            text: "The chronology of Malaviya's life kept by the Malaviya Mission lists a **\"Satyagraha at Sangam, Allahabad\"** in 1924, and Nehru's *An Autobiography* includes an episode on **Malaviya's satyagraha at the Kumbh**. By the twelve-year cycle, 1924 was an **Ardh Kumbh** year at Prayag.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Still being checked",
            text: "The episode is usually told as a protest against a government restriction on bathing at the confluence, which Nehru joined. We have not yet checked the details against Nehru's text and contemporary reports, so we don't describe them here (G-29).",
          },
        ],
      },
      {
        id: "life",
        heading: "Life and work",
        blocks: [
          {
            type: "ul",
            items: [
              "**Born** in Allahabad in 1861 into a family of Sanskrit scholars; studied in Allahabad and Calcutta.",
              "**Journalist and lawyer**: founded the Hindi weekly *Abhyudaya* and the English daily *The Leader* in Allahabad, and practised at the Allahabad High Court.",
              "**Congress leader**: four times president of the Indian National Congress.",
              "**Educator**: founded Banaras Hindu University in Varanasi in 1916 and was its vice-chancellor for nearly twenty years.",
              "**Died** in Allahabad in 1946. Awarded the Bharat Ratna, posthumously, in 2015.",
            ],
          },
          {
            type: "p",
            text: "He was called **Mahamana**, \"great-souled\". He was also a founder of the Hindu Mahasabha, and his religious and political views, like those of many leaders of his time, are debated by historians.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "What was Malaviya's satyagraha at the Sangam?",
        a: "A protest he led at the Sangam in Allahabad in 1924, an Ardh Kumbh year, recorded in his chronology and in Nehru's autobiography. We are still checking the details.",
      },
      {
        q: "Was Madan Mohan Malaviya from Prayagraj?",
        a: "Yes. He was born in Allahabad (now Prayagraj) in 1861 and died there in 1946.",
      },
    ],
    sources: [
      wiki("Madan_Mohan_Malaviya"),
      { label: "Life sketch of Mahamana (Malaviya Mission)", href: "https://www.malaviyamission.org/AboutMahamana/LifeSketch-Detail.php?id=7" },
      { label: "Jawaharlal Nehru: a literary gaolbird (Triveni journal, Wisdom Library)", href: "https://www.wisdomlib.org/history/compilation/triveni-journal/d/doc72118.html" },
    ],
    related: [
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the satyagraha took place" },
      { label: "Mark Twain", href: "/people/mark-twain", description: "Saw the Mela a generation earlier" },
      { label: "Prayagwals", href: "/people/prayagwals", description: "The pilgrimage priests of Prayag" },
    ],
  },
  // ── Yajnavalkya ───────────────────────────────────────────────────────────
  {
    slug: "yajnavalkya",
    kind: "historical",
    group: "history",
    name: "Rishi Yajnavalkya",
    nameHi: "ऋषि याज्ञवल्क्य",
    summary: "The Vedic sage who, in the Ramcharitmanas, stays on at Prayag after the month of Magh and tells Bharadwaj the story of Rama.",
    lead: "**Yajnavalkya** (याज्ञवल्क्य) is one of the most celebrated sages of the Vedic tradition: a teacher in the **Brihadaranyaka Upanishad**, credited with the **Shukla Yajurveda** and the law book *Yajnavalkya Smriti*. In Tulsidas's **Ramcharitmanas**, he is among the sages who come to Prayag for the month of Magh, and when the others leave, he stays on at [Bharadwaj's](/people/bharadwaj) ashram and tells him the story of Rama, the frame in which much of the poem is told.",
    history: {
      lived: "Vedic age (tradition)",
      connection: "In the Ramcharitmanas, stays at Prayag after Magh and tells Bharadwaj the story of Rama",
      knownFrom: "The Brihadaranyaka Upanishad, the Shatapatha Brahmana and Tulsidas's Ramcharitmanas (Bal Kand)",
      certainty: "scripture",
      sortYear: -1400,
      when: "Vedic age",
      reference: "https://en.wikipedia.org/wiki/Yajnavalkya",
    },
    sections: [
      {
        id: "the-sage",
        heading: "The sage of the Upanishad",
        blocks: [
          {
            type: "p",
            text: "In the **Brihadaranyaka Upanishad**, Yajnavalkya debates the learned men of King Janaka's court and teaches his wife **Maitreyi** about the Self (atman). His teaching of *neti neti* (\"not this, not this\") is one of the best-known in Indian philosophy. His other wife, **Katyayani**, and his debate with the woman philosopher **Gargi** are also told there.",
          },
        ],
      },
      {
        id: "at-prayag",
        heading: "At Prayag, after Magh",
        blocks: [
          {
            type: "p",
            text: "Tulsidas begins one of the Ramcharitmanas's frames at Prayag: sages come every Magh, bathe at the Triveni and stay at Bharadwaj's ashram. When the month ends and they leave, Bharadwaj asks Yajnavalkya to stay and resolve his doubts about Rama, and Yajnavalkya begins with the story of Shiva and Sati. For many devotees this scene, two sages talking of God by the Sangam after the Mela, is the spirit of Kalpvas itself.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "What is Yajnavalkya's link to the Magh Mela?",
        a: "In Tulsidas's Ramcharitmanas, he is one of the sages who come to Prayag for Magh; he stays on at Bharadwaj's ashram and tells him the story of Rama.",
      },
      {
        q: "Who was Yajnavalkya?",
        a: "A great sage of the Vedic tradition, a teacher in the Brihadaranyaka Upanishad, credited with the Shukla Yajurveda and the Yajnavalkya Smriti.",
      },
    ],
    sources: [{ label: "Yajnavalkya (Wikipedia)", href: "https://en.wikipedia.org/wiki/Yajnavalkya" }],
    related: [
      { label: "Rishi Bharadwaj", href: "/people/bharadwaj", description: "His host at Prayag" },
      { label: "Goswami Tulsidas", href: "/people/tulsidas", description: "Who tells their story" },
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "Who keep the month of Magh today" },
    ],
  },

  // ── Nishadraj Guh ─────────────────────────────────────────────────────────
  {
    slug: "nishadraj-guh",
    kind: "historical",
    group: "history",
    name: "Nishadraj Guh",
    nameHi: "निषादराज गुह",
    summary: "The king of the Nishads in the Ramayana, who welcomed Rama at Shringverpur near Prayag and had him ferried across the Ganga.",
    lead: "**Nishadraj Guh** (निषादराज गुह) is the king of the **Nishads**, the boat and forest people of the Ganga, in the **Ramayana**. When Rama, Sita and Lakshmana leave Ayodhya for exile, Guh welcomes them at his capital **Shringverpur** on the Ganga, upstream of Prayag, and has them ferried across the river. He is honoured as Rama's friend, and he is the pride of the [boat families](/people/boatmen) of the Sangam today.",
    history: {
      alsoKnownAs: "Guha, Nishad Raj",
      lived: "Age of the Ramayana (scripture)",
      connection: "King of Shringverpur near Prayag; ferried Rama across the Ganga",
      knownFrom: "The Valmiki Ramayana (Ayodhya Kanda) and the Ramcharitmanas",
      certainty: "scripture",
      sortYear: -1300,
      when: "Ramayana",
      reference: "https://en.wikipedia.org/wiki/Guha_(Ramayana)",
    },
    sections: [
      {
        id: "in-the-ramayana",
        heading: "In the Ramayana",
        blocks: [
          {
            type: "p",
            text: "In Valmiki's Ramayana, Guh meets Rama on the bank of the Ganga at Shringverpur, offers him his kingdom, and keeps watch through the night as Rama sleeps on a bed of grass. In the morning he provides a boat to carry the exiles across. When Bharata later comes after Rama, Guh first suspects him, then guides him on. In the **Ramcharitmanas**, Tulsidas adds the beloved scene of the boatman **Kewat**, who insists on washing Rama's feet before letting him into his boat.",
          },
        ],
      },
      {
        id: "shringverpur",
        heading: "Shringverpur today",
        blocks: [
          {
            type: "p",
            text: "**Shringverpur**, on the Ganga in Prayagraj district upstream of the city, is identified with Guh's capital. It is a place of pilgrimage, with a memorial and temples linked to the story, and excavations there have found remains of an ancient town.",
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Who was Nishadraj Guh?",
        a: "The king of the Nishads in the Ramayana, who welcomed Rama at Shringverpur on the Ganga near Prayag and had him ferried across the river.",
      },
      {
        q: "Where is Shringverpur?",
        a: "On the Ganga in Prayagraj district, upstream of the city. It is identified with Guh's capital in the Ramayana.",
      },
    ],
    sources: [
      { label: "Guha (Ramayana) (Wikipedia)", href: "https://en.wikipedia.org/wiki/Guha_(Ramayana)" },
      { label: "Shringverpur (Wikipedia)", href: "https://en.wikipedia.org/wiki/Shringverpur" },
    ],
    related: [
      { label: "Boatmen of the Sangam", href: "/people/boatmen", description: "The Nishad boat families today" },
      { label: "Rishi Bharadwaj", href: "/people/bharadwaj", description: "Whose ashram Rama reached next" },
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the boats go" },
    ],
  },

  // ── Adi Shankaracharya ────────────────────────────────────────────────────
  {
    slug: "adi-shankaracharya",
    kind: "historical",
    group: "history",
    name: "Adi Shankaracharya",
    nameHi: "आदि शंकराचार्य",
    summary: "The philosopher of Advaita and organiser of the Dashnami order, who by tradition met the scholar Kumarila Bhatta at Prayag.",
    lead: "**Adi Shankaracharya** (आदि शंकराचार्य), usually dated to the **8th century CE**, was the great teacher of **Advaita Vedanta**, the philosophy of non-duality. Tradition credits him with organising Hindu renunciates into the **Dashnami** order and founding the maths whose heads are the [Shankaracharyas](/people/shankaracharyas), so the [Dandi sanyasis](/people/dandi-sanyasis) and the Shaiva akharas all look back to him. His traditional biographies place a famous meeting at **Prayag**: with the scholar **Kumarila Bhatta**, at the end of Kumarila's life.",
    history: {
      alsoKnownAs: "Shankara, Bhagavatpada",
      lived: "c. 700–750 CE (dates disputed; tradition gives other dates)",
      connection: "By tradition, met Kumarila Bhatta at Prayag; founder of the order behind the Dandis and Shaiva akharas",
      knownFrom: "His own works; the later Shankara Vijaya (Digvijaya) biographies",
      certainty: "tradition",
      sortYear: 720,
      when: "8th century",
      reference: "https://en.wikipedia.org/wiki/Adi_Shankara",
    },
    sections: [
      {
        id: "at-prayag",
        heading: "The meeting at Prayag",
        blocks: [
          {
            type: "p",
            text: "The **Shankara Vijaya** biographies, written centuries after his time, tell that Shankara came to Prayag to meet **Kumarila Bhatta**, the great scholar of the Mimamsa school. He found Kumarila on a slow-burning pyre of rice husk, taking his own life as penance for having once deceived and then defeated his teacher. Kumarila declined to come down, and sent Shankara on to debate his disciple **Mandana Mishra**.",
          },
          {
            type: "p",
            text: "The [Shankar Viman Mandapam](/places/shankar-viman-mandapam), the tall South Indian-style temple near the Sangam, is associated with Adi Shankaracharya, and local belief connects the site with this meeting. Historians treat the story as tradition.",
          },
          {
            type: "callout",
            tone: "info",
            text: "A popular belief, repeated by the akharas, holds that Adi Shankaracharya started the Kumbh Mela at Prayag to bring holy men together. Historians have not found evidence for this.",
          },
        ],
      },
      {
        id: "legacy",
        heading: "His legacy at the Mela",
        blocks: [
          {
            type: "ul",
            items: [
              "**The Dashnami order**: the ten names (Giri, Puri, Saraswati and others) carried by Shaiva sanyasis.",
              "**The maths and the Shankaracharyas**: see [Shankaracharyas](/people/shankaracharyas).",
              "**The Dandis**: [Dandi sanyasis](/people/dandi-sanyasis) follow his discipline; tradition holds he was himself a Dandi.",
              "**The Shaiva akharas**, including [Juna](/discover/akharas/juna-akhara), trace their roots to his order.",
            ],
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Did Adi Shankaracharya start the Kumbh Mela?",
        a: "This is a popular belief, but historians have found no evidence for it. Records of a twelve-year Kumbh at Prayag appear only in the 19th century.",
      },
      {
        q: "What is Adi Shankaracharya's link to Prayag?",
        a: "His traditional biographies say he met the scholar Kumarila Bhatta at Prayag. The Shankar Viman Mandapam near the Sangam is associated with him.",
      },
    ],
    sources: [
      { label: "Adi Shankara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Adi_Shankara" },
      { label: "Kumarila Bhatta (Wikipedia)", href: "https://en.wikipedia.org/wiki/Kum%C4%81rila_Bha%E1%B9%AD%E1%B9%ADa" },
    ],
    related: [
      { label: "Shankar Viman Mandapam", href: "/places/shankar-viman-mandapam", description: "The temple near the Sangam linked to him" },
      { label: "Shankaracharyas", href: "/people/shankaracharyas", description: "The heads of the maths he founded" },
      { label: "Dandi Sanyasis", href: "/people/dandi-sanyasis", description: "Who follow his discipline" },
    ],
  },

  // ── Ramananda ─────────────────────────────────────────────────────────────
  {
    slug: "ramananda",
    kind: "historical",
    group: "history",
    name: "Swami Ramananda",
    nameHi: "स्वामी रामानंद",
    summary: "The 14th–15th century Vaishnava teacher, born at Prayag by tradition, whose Ramanandi order is the largest in Khak Chowk.",
    lead: "**Swami Ramananda** (स्वामी रामानंद) was a Vaishnava teacher of the 14th–15th century who spread devotion to **Sita and Rama** across north India and welcomed disciples of every caste. Indian sources agree that he was **born at Prayag**; he lived most of his life in **Varanasi**. The **Ramanandi** order he founded is the largest Vaishnava order of north India: its bairagis fill [Khak Chowk](/people/khak-chowk), and its three armed divisions are the Vaishnava akharas.",
    history: {
      alsoKnownAs: "Jagadguru Ramanandacharya",
      lived: "c. 14th–15th century (exact dates uncertain)",
      connection: "Born at Prayag by tradition; founder of the Ramanandi order of Khak Chowk and the Vaishnava akharas",
      knownFrom: "Nabhadas's Bhaktamal and later Ramanandi sources",
      certainty: "tradition",
      sortYear: 1400,
      when: "c. 1400",
      reference: "https://en.wikipedia.org/wiki/Ramananda",
    },
    sections: [
      {
        id: "life-and-teaching",
        heading: "Life and teaching",
        blocks: [
          {
            type: "p",
            text: "Ramananda's dates are uncertain; scholars place him between the late 14th and the 15th century. According to the *Bhaktamal* of Nabhadas, he studied under **Raghavananda**, a teacher of the Ramanuja tradition, and settled in Varanasi. He taught devotion to Rama in the language of the people rather than Sanskrit alone, and is said to have accepted disciples regardless of caste.",
          },
          {
            type: "p",
            text: "Tradition counts among his disciples some of the great poet-saints of north India, including **Kabir** and **Ravidas**, though some scholars question these links.",
          },
        ],
      },
      {
        id: "at-the-mela",
        heading: "His order at the Mela",
        blocks: [
          {
            type: "ul",
            items: [
              "**Ramanandi bairagis** are the largest group in [Khak Chowk](/people/khak-chowk).",
              "**The three Vaishnava akharas** (Nirmohi, Digambar and Nirvani Ani) are Ramanandi; see [Nirmohi Ani Akhara](/discover/akharas/nirmohi-ani-akhara).",
              "**His birth anniversary** (Ramananda Jayanti) falls in the Magh Mela season and is celebrated by Vaishnava saints in their camps.",
              "**Jagadguru Ramanandacharya** is the title of the heads of Ramanandi seats today.",
            ],
          },
        ],
      },
    ],
    etiquette: [],
    faqs: [
      {
        q: "Was Swami Ramananda born in Prayagraj?",
        a: "Indian sources agree that he was born at Prayag; he lived most of his life in Varanasi. His exact dates are uncertain.",
      },
      {
        q: "What is the Ramanandi Sampradaya?",
        a: "The order founded by Ramananda, devoted to Sita and Rama. It is the largest Vaishnava order of north India; the three Vaishnava akharas and most bairagis of Khak Chowk belong to it.",
      },
    ],
    sources: [
      { label: "Ramananda (Wikipedia)", href: "https://en.wikipedia.org/wiki/Ramananda" },
      { label: "Ramanandi Sampradaya (Wikipedia)", href: "https://en.wikipedia.org/wiki/Ramanandi_Sampradaya" },
      { label: "Seers at the Magh Mela mark Ramanandacharya's birth anniversary (Deccan Herald)", href: "https://www.deccanherald.com/india/uttar-pradesh/seers-at-prayagrajs-magh-mela-bless-yogi-adityanath-as-future-pm-3857916" },
    ],
    related: [
      { label: "Khak Chowk", href: "/people/khak-chowk", description: "The camps of Ramanandi bairagis" },
      { label: "Acharya Bada", href: "/people/acharya-bada", description: "The camps of the Vaishnava acharyas" },
      { label: "Nirmohi Ani Akhara", href: "/discover/akharas/nirmohi-ani-akhara", description: "A Ramanandi akhara" },
    ],
  },
];
