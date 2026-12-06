/**
 * The three Vaishnava (Ramanandi Bairagi) "Ani" akharas. Accuracy rules: see `akharas.ts`.
 */
import type { Akhara } from "./akharas.ts";

/** Shared background paragraph: the three Anis were organised together. */
const galtaOrigin =
  "The three Vaishnava akharas, Nirmohi, Digambar and Nirvani, were organised together as armed **Anis** (divisions) of the **Ramanandi** Bairagi sadhus in the early or mid **18th century**, under **Swami Balanand**, the chief mahant of the Hanuman temple at **Galta near Jaipur**. Historians date the Galta gathering to around **1720** (following Meenakshi Jain's *Rama and Ayodhya*) or **1749** (following Jadunath Sarkar). The akharas themselves trace their roots further back, to Swami Ramananda and his successors.";

export const vaishnavaAkharas: Akhara[] = [
  // ── Nirmohi Ani ───────────────────────────────────────────────────────────
  {
    slug: "nirmohi-ani-akhara",
    name: "Nirmohi Ani Akhara",
    nameHi: "श्री पंच रामानंदीय निर्मोही अनी अखाड़ा",
    fullName: "Shri Panch Ramanandiya Nirmohi Ani Akhara",
    tradition: "vaishnava",
    summary: "A Ramanandi Vaishnava akhara devoted to Rama and Hanuman, with its old seat at Ramghat, Ayodhya.",
    lead: "**Nirmohi Ani Akhara** (निर्मोही अनी अखाड़ा) is one of the three Vaishnava akharas of the **Ramanandi Bairagi** sadhus, who worship **Lord Rama** and **Hanuman**. \"Nirmohi\" means \"free of attachment\". Its old seat is at **Ramghat in Ayodhya**, and it is widely known for its long role in the Ayodhya Ram Janmabhoomi case.",
    glance: {
      deity: "Lord Rama and Hanuman; flag: the Kapidhwaj (Hanuman banner)",
      seat: "Ramghat, Ayodhya; centres also at Vrindavan and other Vaishnava tirthas",
      founded: "Organised as an Ani in the 18th century under Swami Balanand (c. 1720 or 1749); the akhara claims older roots",
      snanGroup: "Bathes with Digambar Ani and Nirvani Ani, after the Sanyasi akharas",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          { type: "p", text: galtaOrigin },
          {
            type: "p",
            text: "At Galta, each Ani was given a role in the Bairagi order: **Digambar** as the \"Raja\" (king), **Nirmohi** as the \"Mantri\" (minister or commander) and **Nirvani** as the \"Sena\" (army). Historians record that a mahant of Nirmohi Akhara, **Govindadas**, established the first Ramanandi akhara presence in Ayodhya around 1720. Nirmohi's own claim, recorded in the Ayodhya court records, is that the three Anis were founded about 500 years ago; that claim was disputed in court.",
          },
          {
            type: "p",
            text: "In the 20th century Nirmohi Akhara became a party to the **Ayodhya Ram Janmabhoomi litigation**, claiming the right to manage worship at the site. In its 2019 judgment the Supreme Court did not accept Nirmohi's suit, but directed that the akhara be given appropriate representation in the trust set up to build the temple.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Ramanandi sadhus follow the bhakti teaching of **Swami Ramananda**: devotion to **Rama and Sita**, with **Hanuman** as the ideal servant and protector. Bairagis wear white or saffron, mark their foreheads with the Vaishnava **urdhva pundra** (a tall tilak, often with a red line), wear tulsi beads, and greet each other with \"Sita Ram\" or \"Jai Shri Ram\".",
          },
          {
            type: "p",
            text: "The Vaishnava akharas carry the **Kapidhwaj**, a banner showing Hanuman. Like the Shaiva akharas they keep a tradition of armed sadhus, called **Naga Bairagis**, but these Nagas do not go naked in procession as many Shaiva Nagas do.",
          },
          {
            type: "p",
            text: "Each Ani is a federation. Under the three Anis sit several smaller Vaishnava akharas and hundreds of **khalsas** (groups of sadhus travelling and living together under a mahant).",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Nirmohi Ani at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the Kumbh, the three Vaishnava Anis bathe after the seven sanyasi akharas. At the 2025 Maha Kumbh they began from about 8.25 am on the Basant Panchami Amrit Snan. Reports differ on which of the three led on each day.",
          },
          {
            type: "p",
            text: "At the yearly Magh Mela, Vaishnava sadhus are a large part of the saints' camps, especially in the **Khak Chowk** area, where many Bairagi khalsas set up. See [the Magh Mela section](/discover/akharas#at-the-magh-mela) of the main akhara guide.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What does 'Ani' mean in Nirmohi Ani Akhara?",
        a: "Ani means a division or army. The three Vaishnava akharas were organised as three Anis of the Ramanandi Bairagi sadhus, each with smaller akharas and khalsas under it.",
      },
      {
        q: "What was Nirmohi Akhara's role in the Ayodhya case?",
        a: "It claimed the right to manage worship at the Ram Janmabhoomi site. The Supreme Court did not accept its suit in 2019 but directed that it be given representation in the temple trust.",
      },
      {
        q: "Do Vaishnava akharas have Naga sadhus?",
        a: "They have armed Naga Bairagis, but these sadhus do not go unclothed in procession as many Shaiva Nagas do.",
      },
    ],
    sources: [
      { label: "Nirmohi Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Nirmohi_Akhara" },
      { label: "Swami Balanand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Swami_Balanand" },
    ],
  },

  // ── Digambar Ani ──────────────────────────────────────────────────────────
  {
    slug: "digambar-ani-akhara",
    name: "Digambar Ani Akhara",
    nameHi: "श्री पंच रामानंदीय दिगंबर अनी अखाड़ा",
    fullName: "Shri Panch Ramanandiya Digambar Ani Akhara",
    tradition: "vaishnava",
    summary: "The Ramanandi Ani given the role of 'Raja' among the three Vaishnava akharas; a major Ayodhya institution.",
    lead: "**Digambar Ani Akhara** (दिगंबर अनी अखाड़ा) is one of the three Vaishnava akharas of the **Ramanandi Bairagi** sadhus. When the three Anis were organised in the 18th century, Digambar was given the role of **\"Raja\"**, the king of the Bairagi order. Its best-known centre is the Digambar Akhara in **Ayodhya**.",
    glance: {
      deity: "Lord Rama and Hanuman; flag: the Kapidhwaj (Hanuman banner)",
      seat: "Ayodhya; some sources name Sabarkantha in Gujarat",
      founded: "Organised as an Ani in the 18th century under Swami Balanand (c. 1720 or 1749)",
      snanGroup: "Bathes with Nirmohi Ani and Nirvani Ani, after the Sanyasi akharas",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          { type: "p", text: galtaOrigin },
          {
            type: "p",
            text: "**Digambar** literally means \"clothed by the sky\", and at Galta this Ani was given the role of **\"Raja\"** (king), with Nirmohi as \"Mantri\" (minister) and Nirvani as \"Sena\" (army). In Vaishnava usage the name is a title of the renunciate, not an instruction to go without clothes: Digambar Ani sadhus are clothed Bairagis.",
          },
          {
            type: "p",
            text: "The **Digambar Akhara in Ayodhya** became one of the most prominent Vaishnava institutions of the 20th century. Its mahant, **Ramchandra Das Paramhans**, was one of the leading figures of the Ram Janmabhoomi movement.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Digambar Ani shares the Ramanandi faith of the other two Anis: devotion to **Rama and Sita**, reverence for **Hanuman**, the chanting of Rama's name, and the reading of the **Ramcharitmanas** and the Valmiki Ramayana. Sadhus wear the Vaishnava tilak and tulsi beads.",
          },
          {
            type: "p",
            text: "Like the other Anis, it is a federation of smaller akharas and **khalsas**, each led by its own mahant, who come together under the Ani's flag at the Kumbh.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Digambar Ani at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the Kumbh, the three Anis follow the seven sanyasi akharas to the Sangam. The order of the three among themselves has varied: at the 2025 Maha Kumbh, reports for different snan days list them in different orders.",
          },
          {
            type: "p",
            text: "At the Magh Mela, Bairagi khalsas linked to the Anis camp mainly in the **Khak Chowk** area, and Vaishnava acharyas in the **Acharya Bada**. See [the Magh Mela section](/discover/akharas#at-the-magh-mela).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are Digambar Ani sadhus unclothed?",
        a: "No. 'Digambar' is used as a title of renunciation in this Vaishnava order; its sadhus are clothed Bairagis.",
      },
      {
        q: "What role does Digambar Ani have among the Vaishnava akharas?",
        a: "When the three Anis were organised at Galta, Digambar was given the role of 'Raja' (king), Nirmohi of 'Mantri' (minister) and Nirvani of 'Sena' (army).",
      },
    ],
    sources: [{ label: "Swami Balanand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Swami_Balanand" }],
  },

  // ── Nirvani Ani ───────────────────────────────────────────────────────────
  {
    slug: "nirvani-ani-akhara",
    name: "Nirvani Ani Akhara",
    nameHi: "श्री पंच रामानंदीय निर्वाणी अनी अखाड़ा",
    fullName: "Shri Panch Ramanandiya Nirvani Ani Akhara",
    tradition: "vaishnava",
    summary: "The 'army' of the Ramanandi Bairagis, and the akhara that runs Hanumangarhi temple in Ayodhya.",
    lead: "**Nirvani Ani Akhara** (निर्वाणी अनी अखाड़ा) is one of the three Vaishnava akharas of the **Ramanandi Bairagi** sadhus. At its founding it was given the role of **\"Sena\"**, the army of the order, and today it is best known as the akhara that runs **Hanumangarhi**, the great Hanuman temple of Ayodhya.",
    glance: {
      deity: "Hanuman, with Lord Rama; flag: the Kapidhwaj (Hanuman banner)",
      seat: "Hanumangarhi, Ayodhya",
      founded: "Organised as an Ani in the 18th century under Swami Balanand (c. 1720 or 1749)",
      snanGroup: "Bathes with Nirmohi Ani and Digambar Ani, after the Sanyasi akharas",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          { type: "p", text: galtaOrigin },
          {
            type: "p",
            text: "Nirvani was named the **\"Sena\"** (army) of the three Anis. Historians record that in the early 18th century Nirvani Naga Bairagis took control of **Hanuman Tila** in Ayodhya, where **Hanumangarhi** stands, and the temple has been a Nirvani Akhara institution since. Portraits of Swami Ramananda and Swami Balanand hang inside it.",
          },
          {
            type: "p",
            text: "Nirvani sadhus were also part of the 20th-century Ayodhya story: **Abhiram Das**, who is believed to have placed the idols of Rama inside the disputed structure in 1949, belonged to this akhara.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "As a Ramanandi order, Nirvani worships **Rama and Sita** and holds **Hanuman** as the model devotee. Its connection with Hanumangarhi makes Hanuman worship central to its identity, and Tuesday and Saturday, Hanuman's days, are especially important in its temples.",
          },
          {
            type: "p",
            text: "Nirvani keeps the Bairagi tradition of **Naga** (armed) sadhus, who train with traditional weapons and carry them in procession. They do not go unclothed in procession as many Shaiva Nagas do.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Nirvani Ani at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "On the 2025 Basant Panchami Amrit Snan, reports list Nirvani Ani first among the three Vaishnava akharas, from about 8.25 am, followed by Digambar and Nirmohi. On other days the order was reported differently.",
          },
          {
            type: "p",
            text: "At the Magh Mela, Vaishnava khalsas camp mainly in the **Khak Chowk** area. See [the Magh Mela section](/discover/akharas#at-the-magh-mela).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which akhara runs Hanumangarhi in Ayodhya?",
        a: "Hanumangarhi is a temple of the Nirvani Ani Akhara.",
      },
      {
        q: "What role does Nirvani have among the Vaishnava akharas?",
        a: "It was given the role of 'Sena', the army, when the three Anis were organised in the 18th century.",
      },
    ],
    sources: [
      { label: "Swami Balanand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Swami_Balanand" },
      { label: "Nirmohi Akhara: the three Anis (Wikipedia)", href: "https://en.wikipedia.org/wiki/Nirmohi_Akhara" },
    ],
  },
];
