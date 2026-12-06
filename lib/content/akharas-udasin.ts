/**
 * The Udasin and Nirmal akharas. Accuracy rules: see `akharas.ts`.
 */
import type { Akhara } from "./akharas.ts";

const sriChand =
  "The Udasin tradition traces itself to **Sri Chand** (born 1494 at Sultanpur Lodhi), the elder son of **Guru Nanak**, the first Sikh Guru. Sri Chand chose the life of a renunciate rather than a householder, and the ascetics who followed him became known as **Udasis** (from *udasin*, \"detached\" or \"indifferent to the world\"). Udasins call him **Guru Chandradev** or Bhagwan Shrichandra.";

export const udasinAkharas: Akhara[] = [
  // ── Bada Udasin ───────────────────────────────────────────────────────────
  {
    slug: "bada-udasin-akhara",
    name: "Bada Udasin Akhara",
    nameHi: "श्री पंचायती अखाड़ा बड़ा उदासीन निर्वाण",
    fullName: "Shri Panchayati Akhara Bada Udasin Nirvan",
    tradition: "udasin",
    summary: "The senior Udasin akhara, following Sri Chand, son of Guru Nanak, with its main ashram in Prayagraj.",
    lead: "**Bada Udasin Akhara** (बड़ा उदासीन अखाड़ा), formally the Shri Panchayati Akhara Bada Udasin Nirvan, is the senior of the two Udasin akharas. It follows **Sri Chand**, the ascetic son of Guru Nanak, and its **main ashram is in Prayagraj**, at Krishna Nagar near Kydganj.",
    glance: {
      deity: "Sri Chand (Guru Chandradev); Udasins also worship the five deities (panchdev)",
      seat: "Krishna Nagar, Kydganj, Prayagraj; branches at Varanasi and Kankhal (Haridwar)",
      founded: "The akhara gives 1825, by Nirvan Baba Pritam Das; another account dates a central Udasi panchayat at Allahabad to 1779",
      snanGroup: "Bathes with Naya Udasin and Nirmal, after the Vaishnava akharas",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          { type: "p", text: sriChand },
          {
            type: "p",
            text: "For centuries Udasis lived in separate **akharas and deras** (monastic centres). The akhara's own account says the Panchayati Akhara was established in **1825** by **Nirvan Baba Pritam Das**. Another historical account says Pritam Das founded a central Udasi organisation at **Allahabad** (Prayagraj) in **1779** with a large donation from a patron. Either way, it was organised at or soon moved to Prayagraj, which remains its home.",
          },
          {
            type: "p",
            text: "The Udasins had a long, sometimes tense relationship with other orders. At the **1819 Haridwar Kumbh**, some Bairagis attacked an Udasi procession that was carrying the Guru Granth Sahib. In 1846 an internal dispute led to a breakaway group forming the [Naya Udasin Akhara](/discover/akharas/naya-udasin-akhara), after which the original became known as the \"Bada\" (senior) akhara.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Udasins stand between the Sikh and wider Hindu traditions. They revere **Sri Chand** and honour the **Guru Granth Sahib**, alongside Sri Chand's own verses (the **Matras**) and Hindu scriptures. They are commonly described as worshipping the **panchdev** (five deities: Ganesha, Shiva, Vishnu, Durga and Surya), and in their temples images and the Granth can sit side by side.",
          },
          {
            type: "p",
            text: "Udasin sadhus are celibate renunciates. Many keep matted hair, smear ash, and keep a **dhuni**, in ways that look similar to Shaiva sanyasis.",
          },
        ],
      },
      {
        id: "organisation",
        heading: "How the akhara is governed",
        blocks: [
          {
            type: "p",
            text: "The akhara is governed by a **Shree Panch**, a council of five senior seers, with Sri Chand believed to be the council's divine witness. The Panch supervise the conduct of monks, settle disputes, decide on initiation and expulsion, and take part in choosing mahants. **Kothari** and **Bhandari** officers keep its accounts and stores.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Bada Udasin Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "Because its main ashram is in Prayagraj, Bada Udasin's entry into the Mela is a home-town event. At a Kumbh it enters its camp with its **dharma dhwaja** (sacred flag), and the akhara is known for raising a flag about **75 feet** tall at its Kumbh camp.",
          },
          {
            type: "p",
            text: "At the Kumbh the Udasin and Nirmal akharas bathe **after** the sanyasi and Vaishnava akharas. At the 2025 Maha Kumbh the order of the last group was Naya Udasin, Bada Udasin, then Nirmal. In May 2025 the three formed their own **Udasin Nirmal Parishad**.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who founded the Udasin tradition?",
        a: "The Udasins follow Sri Chand (born 1494), the elder son of Guru Nanak, who chose the life of a renunciate.",
      },
      {
        q: "Where is Bada Udasin Akhara?",
        a: "Its main ashram is in Krishna Nagar, Kydganj, Prayagraj. It also has branches in Varanasi and Kankhal (Haridwar).",
      },
      {
        q: "Are Udasins Sikh or Hindu?",
        a: "They draw on both. They revere Sri Chand and the Guru Granth Sahib as well as Hindu scriptures and deities, and they are one of the 13 akharas of the Akhara Parishad.",
      },
    ],
    sources: [
      { label: "Udasin Panchayati Bada Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Udasin_Panchayati_Bada_Akhara" },
      { label: "Bada Udasin Akhara website", href: "https://udasinpanchayatibadaakhara.com/about-us/" },
      { label: "Sri Chand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Sri_Chand" },
    ],
  },

  // ── Naya Udasin ───────────────────────────────────────────────────────────
  {
    slug: "naya-udasin-akhara",
    name: "Naya Udasin Akhara",
    nameHi: "श्री पंचायती उदासीन नया अखाड़ा",
    fullName: "Shri Panchayati Udasin Naya Akhara",
    tradition: "udasin",
    summary: "The second Udasin akhara, formed in 1846 and based in Kankhal, Haridwar; followers of Sri Chand.",
    lead: "**Naya Udasin Akhara** (नया उदासीन अखाड़ा), formally the Shri Panchayati Udasin Naya Akhara, is the younger of the two Udasin akharas. \"Naya\" means \"new\": it was formed in **1846** by a group that separated from the [Bada Udasin Akhara](/discover/akharas/bada-udasin-akhara). It is based at **Kankhal in Haridwar**.",
    glance: {
      deity: "Sri Chand (Guru Chandracharya)",
      seat: "Kankhal (Mayapur area), Haridwar",
      founded: "1846, by Mahant Sudhir Das, as a breakaway from the Bada Udasin Akhara",
      snanGroup: "Bathes with Bada Udasin and Nirmal, after the Vaishnava akharas",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          { type: "p", text: sriChand },
          {
            type: "p",
            text: "The Naya Akhara was founded in **1846** by **Mahant Sudhir Das** after an internal dispute in the Udasin Panchayati Akhara. The two akharas have remained separate institutions since, but they share the same faith and stand together at the Kumbh.",
          },
          {
            type: "p",
            text: "Its headquarters is at **Kankhal**, the old pilgrimage quarter of Haridwar, where many Udasin ashrams are found.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Its members call Sri Chand **Guru Chandracharya**. Like the Bada akhara, Naya Udasin honours the Guru Granth Sahib alongside Sri Chand's Matras and Hindu scriptures, and its sadhus are celibate renunciates who keep the dhuni and often wear matted hair and ash.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Naya Udasin Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the 2025 Maha Kumbh, Naya Udasin was the first of the three Udasin and Nirmal akharas to bathe, after the sanyasi and Vaishnava akharas had finished. In May 2025 it joined Bada Udasin and Nirmal in forming the **Udasin Nirmal Parishad**.",
          },
          {
            type: "p",
            text: "At the yearly Magh Mela, Udasin saints may keep camps, but there is no formal akhara procession.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Why is it called the Naya (new) Udasin Akhara?",
        a: "Because it was formed later, in 1846, by a group that separated from the original Udasin akhara, which then became known as the Bada (senior) akhara.",
      },
      {
        q: "Where is Naya Udasin Akhara based?",
        a: "At Kankhal in Haridwar, Uttarakhand.",
      },
    ],
    sources: [
      { label: "Udasin Panchayati Naya Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Udasin_Panchayati_Naya_Akhara" },
      { label: "Sri Chand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Sri_Chand" },
    ],
  },

  // ── Nirmal ────────────────────────────────────────────────────────────────
  {
    slug: "nirmal-akhara",
    name: "Nirmal Akhara",
    nameHi: "श्री पंचायती निर्मल अखाड़ा",
    fullName: "Shri Panchayati Nirmal Akhara",
    tradition: "udasin",
    summary: "The akhara of the Nirmala scholars, which reveres the Guru Granth Sahib; based in Kankhal, Haridwar.",
    lead: "**Nirmal Akhara** (निर्मल अखाड़ा), formally the Shri Panchayati Nirmal Akhara, is the akhara of the **Nirmala** tradition of scholar-ascetics, who trace their learning to the Sikh Gurus. The **Guru Granth Sahib** is at the heart of its worship. It is based at **Kankhal in Haridwar**, and it is traditionally the **last akhara to bathe** at the Kumbh.",
    glance: {
      alsoKnownAs: "Formerly Dharam Dhuja Akhara Guru Gobind Singh Ji",
      deity: "The Guru Granth Sahib",
      seat: "Sati Ghat Road, Kankhal, Haridwar",
      founded: "Mid-19th century: sources give 1856 (Punjab) or 7 August 1862",
      snanGroup: "Bathes last, after Naya Udasin and Bada Udasin",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "The **Nirmalas** (\"the pure ones\") are a tradition of Sikh scholar-ascetics. Their own tradition holds that **Guru Gobind Singh** sent learned Sikhs to Varanasi to study Sanskrit and the Indian philosophical traditions, and that the Nirmalas descend from them. Over time they became known as teachers of both the Sikh scriptures and Vedanta.",
          },
          {
            type: "p",
            text: "The akhara as an organised body dates from the **mid-19th century**. Sources differ: one gives **1856 in Punjab**, another says it was formally constituted on **7 August 1862**. It was formerly known as the **Dharam Dhuja Akhara Guru Gobind Singh Ji**.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Nirmal Akhara is the only akhara whose central object of worship is the **Guru Granth Sahib**. Its constitution requires new members to take their vows on the Granth, and **kirtan** and the reverent reading of the Granth are held twice daily.",
          },
          {
            type: "p",
            text: "Nirmala sadhus are celibate renunciates. Many are known as scholars and teachers, and the akhara's centres have long run schools of Sanskrit and Gurmukhi learning.",
          },
        ],
      },
      {
        id: "organisation",
        heading: "How the akhara is governed",
        blocks: [
          {
            type: "p",
            text: "Its highest authority is the **Sri Mahant**, with a governing body of about 25 senior religious figures below the Sri Mahant. Its touring unit at a Mela includes a head mahant, a **granthi** (reader of the Granth), a pujari, a pandit or giani, a **kothari** (steward), attendants (karbaris) and a **bhandari** (cook).",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Nirmal Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the Kumbh, Nirmal Akhara is the **last of the 13 akharas** to bathe. At the 2025 Maha Kumbh it left the Sangam after 3 pm, closing the akharas' Amrit Snan for the day. Its procession is led by the Guru Granth Sahib, with kirtan.",
          },
          {
            type: "p",
            text: "In May 2025 Nirmal Akhara joined the two Udasin akharas in forming the **Udasin Nirmal Parishad**.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which akhara bathes last at the Kumbh?",
        a: "Nirmal Akhara. At the 2025 Maha Kumbh it bathed after the two Udasin akharas and left the Sangam after 3 pm.",
      },
      {
        q: "Is the Guru Granth Sahib worshipped in Nirmal Akhara?",
        a: "Yes. The Guru Granth Sahib is at the centre of its worship; new members take their vows on it, and kirtan is held twice daily.",
      },
      {
        q: "Where is Nirmal Akhara's headquarters?",
        a: "At Sati Ghat Road in Kankhal, Haridwar.",
      },
    ],
    sources: [{ label: "Panchayati Akhara Nirmal (Wikipedia)", href: "https://en.wikipedia.org/wiki/Panchayati_Akhara_Nirmal" }],
  },
];
