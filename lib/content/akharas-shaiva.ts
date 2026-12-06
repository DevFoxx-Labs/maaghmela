/**
 * The seven Shaiva (Dashnami sanyasi) akharas. Accuracy rules: see `akharas.ts`.
 * Links to other akhara pages use their paths directly (checked by `pnpm check:content`).
 */
import type { Akhara } from "./akharas.ts";

export const shaivaAkharas: Akhara[] = [
  // ── Juna ──────────────────────────────────────────────────────────────────
  {
    slug: "juna-akhara",
    name: "Juna Akhara",
    nameHi: "श्री पंचदशनाम जूना अखाड़ा",
    fullName: "Shri Panch Dashnam Juna Akhara",
    tradition: "shaiva",
    summary: "The largest of the 13 akharas: home to the greatest number of Naga sadhus, devoted to Guru Dattatreya.",
    lead: "**Juna Akhara** (जूना अखाड़ा), formally the Shri Panch Dashnam Juna Akhara, is the largest of the thirteen recognised akharas and the one most people picture when they think of Naga sadhus. It is a Shaiva order of Dashnami sanyasis whose presiding deity is **Guru Dattatreya**, and its processions are the biggest and most crowded at every Kumbh.",
    glance: {
      alsoKnownAs: "Bhairav Akhara",
      deity: "Guru Dattatreya",
      seat: "Hanuman Ghat, Varanasi (main seat); large ashrams in Haridwar and other tirthas",
      founded: "Tradition gives 1145 CE at Karnaprayag (Uttarakhand); other accounts give 1146 or 1259 CE",
      snanGroup: "Bathes with Avahan and Panchagni (third Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "Juna means \"old\", and the akhara's own tradition places its roots in the oldest layer of the Dashnami order founded by **Adi Shankaracharya**. As an organised akhara, the most widely repeated account says it was established in **1145 CE at Karnaprayag** in the Garhwal Himalaya. Other writers give 1146 or 1259 CE. As with all the old akharas, these dates come from the order's own records and oral tradition, so treat them as tradition rather than settled history.",
          },
          {
            type: "p",
            text: "In its early history it was known as the **Bhairav Akhara**, after Bhairav, the fierce form of Shiva who guards sacred places. Over the centuries it absorbed many smaller groups of sanyasis and grew into the largest of all the akharas. It registered with the Akhil Bharatiya Akhara Parishad when the Parishad was formed in 1954, and it has remained one of the Parishad's most influential members.",
          },
          {
            type: "p",
            text: "Its main seat is at **Hanuman Ghat in Varanasi**, on the Ganga. The Bade Hanuman idol there, which tradition says was installed by Samarth Ramdas, is kept inside the Juna Akhara premises. The akhara also runs large ashrams in Haridwar and at the other Kumbh cities.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Juna's presiding deity is **Guru Dattatreya**, the teacher who is worshipped as Brahma, Vishnu and Shiva in one form and who is regarded as the first guru of wandering ascetics. Every Juna camp keeps his image or symbol at its centre, beside the akhara's flag, its sacred weapons and the ever-burning **dhuni** (sacred fire).",
          },
          {
            type: "p",
            text: "Members are Dashnami sanyasis, so each carries one of the ten Shankaracharya names, most often **Giri** or **Puri** in Juna. The akhara is best known for its **Naga sadhus**: ascetics who have renounced even clothing, cover their bodies in sacred ash (vibhuti), wear their hair in long matted locks (jata) and keep the akhara's warrior heritage alive by carrying tridents, swords and spears.",
          },
          {
            type: "p",
            text: "Juna also initiates **women sanyasinis**, and its women's wing is one of the most visible in any akhara. Since the 2019 Kumbh at Prayagraj, the **Kinnar Akhara**, the order founded by the transgender community in 2015, has taken part in the Kumbh bathing processions in association with Juna, while keeping its own identity.",
          },
        ],
      },
      {
        id: "organisation",
        heading: "How Juna is organised",
        blocks: [
          {
            type: "p",
            text: "Juna is a federation of sadhu lineages. Their elders sit on a grand council, which is represented by elected secretaries and a **Sabhapati** (president). At each Kumbh, the akhara's divisions elect officers for the Mela:",
          },
          {
            type: "ul",
            items: [
              "**Shri Mahant**: the authority of each division, with an **Ashtakaushal Mahant** as lieutenant.",
              "**Pujari**: performs the rites before the presiding deity.",
              "**Bhandari** and **Kothari**: keep the stores and the accounts.",
              "**Shri Ramta Panch**: a roving council that travels with and guards the akhara's deity, Guru Dattatreya.",
            ],
          },
          {
            type: "p",
            text: "Above the administrative posts sit the spiritual ranks: **Mahamandaleshwars**, who teach and lead their own disciples, and the **Acharya Mahamandaleshwar**, the akhara's senior spiritual head, who presides over Naga initiations. Juna has more Mahamandaleshwars than any other akhara.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Juna Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At a Kumbh or Ardh Kumbh, Juna's **Chhavni Pravesh** (the ceremonial entry into its camp, formerly called Peshwai) is one of the great sights of the Mela: elephants, horses, chariots, bands, and thousands of Naga sadhus walking to the sands of the Sangam. At the 2025 Maha Kumbh, Juna bathed in the third Sanyasi group, together with Avahan and Panchagni, after Mahanirvani with Atal and Niranjani with Anand.",
          },
          {
            type: "p",
            text: "The Maha Kumbh and Ardh Kumbh are also when Juna gives **Naga diksha** (initiation). Candidates are checked by the akhara's officers before the rite, and the final stage is traditionally tied to the Mauni Amavasya bath at Prayagraj.",
          },
          {
            type: "p",
            text: "At the yearly Magh Mela, Juna does not march in full strength as it does at a Kumbh, and there is no formal Amrit Snan. Many of its Mahamandaleshwars and sadhus still keep camps on the Mela sands, where pilgrims can come for darshan, satsang and bhandara (shared meals). See [what to expect at the Magh Mela](/discover/akharas#at-the-magh-mela).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Why is Juna Akhara called the largest akhara?",
        a: "It has the largest number of sanyasis and Naga sadhus of any akhara, and more Mahamandaleshwars than any other. Its Kumbh processions are the biggest.",
      },
      {
        q: "Who is the presiding deity of Juna Akhara?",
        a: "Guru Dattatreya, worshipped as the first guru of wandering ascetics.",
      },
      {
        q: "Where is Juna Akhara's headquarters?",
        a: "Its main seat is at Hanuman Ghat in Varanasi. It also has large ashrams in Haridwar and the other Kumbh cities.",
      },
      {
        q: "Is the Kinnar Akhara part of Juna?",
        a: "Since the 2019 Kumbh the Kinnar Akhara has taken part in the bathing processions in association with Juna Akhara, but it keeps its own identity and leadership.",
      },
    ],
    sources: [
      { label: "Juna Akhara (Incredible India, Ministry of Tourism)", href: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi/juna-akhara" },
      { label: "Kinnar Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Kinnar_Akhara" },
    ],
  },

  // ── Niranjani ─────────────────────────────────────────────────────────────
  {
    slug: "niranjani-akhara",
    name: "Niranjani Akhara",
    nameHi: "श्री पंचायती अखाड़ा निरंजनी",
    fullName: "Shri Panchayati Akhara Niranjani (Taponidhi Shri Niranjani Akhara)",
    tradition: "shaiva",
    summary: "A major Shaiva akhara with its headquarters in Daraganj, Prayagraj, devoted to Lord Kartikeya.",
    lead: "**Niranjani Akhara** (निरंजनी अखाड़ा), formally the Shri Panchayati Akhara Niranjani, is one of the largest and most influential Shaiva akharas, and one of the few whose **headquarters is in Prayagraj itself**, at Daraganj near the Sangam. Its presiding deity is **Lord Kartikeya**, the warrior son of Shiva.",
    glance: {
      deity: "Lord Kartikeya (Skanda)",
      seat: "Daraganj (Mori Gate), Prayagraj",
      founded: "Tradition gives 904 CE (some records 903 CE) at Mandvi in Kutch, Gujarat",
      snanGroup: "Bathes with Anand Akhara (second Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "Niranjani's tradition says it was founded in **904 CE at Mandvi**, a port town in Kutch, Gujarat. Some records give 903 CE. Like the other Shaiva akharas, it grew out of the Dashnami order of **Adi Shankaracharya** and was organised as a body of sanyasis who could both pray and, in unsettled times, defend themselves and the pilgrimage places they served.",
          },
          {
            type: "p",
            text: "The name comes from **Niranjan**, \"the spotless one\", an epithet of the formless divine. The prefix **Taponidhi**, \"treasure of austerity\", is often used in its formal title.",
          },
          {
            type: "p",
            text: "Over the centuries the akhara built a strong base in Prayagraj. Its headquarters at **Daraganj**, by Mori Gate, is close to the Sangam, and the Akhil Bharatiya Akhara Parishad has often held its meetings there. The **Baghambari Gaddi** math, which manages the famous **Bade Hanuman (Lete Hanuman) temple** near the fort, is associated with Niranjani Akhara.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "The presiding deity is **Kartikeya** (also called Skanda or Murugan), the commander of the gods' army. A warrior deity suits an akhara that keeps the old shastradhari (weapon-bearing) tradition: its sacred weapons are worshipped in the camp and carried in procession.",
          },
          {
            type: "p",
            text: "Niranjani is a Dashnami order, and it initiates **Naga sadhus** as well as sanyasis who remain clothed. It is often described as an akhara with a high share of formally educated members, and many of its sanyasis run schools, Sanskrit pathshalas, ashrams and charitable works.",
          },
        ],
      },
      {
        id: "organisation",
        heading: "How Niranjani is organised",
        blocks: [
          {
            type: "p",
            text: "Like the other Panchayati akharas, Niranjani is governed by a council (panchayat) of senior sanyasis. Officers such as the **Shri Mahant**, **secretaries**, **Thanapati** and **Kothari** manage its property, camps and discipline, while the **Acharya Mahamandaleshwar** and **Mahamandaleshwars** lead its spiritual life and give initiation.",
          },
          {
            type: "p",
            text: "Niranjani has a close partnership with [Anand Akhara](/discover/akharas/anand-akhara). The two camp near each other and bathe together at the Kumbh.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Niranjani Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "Because its home is in Prayagraj, Niranjani is a constant presence at the Sangam, not only during the Mela season. At a Kumbh its Chhavni Pravesh into the Mela area is one of the major processions. At the 2025 Maha Kumbh it bathed in the second Sanyasi group with Anand Akhara, after Mahanirvani and Atal.",
          },
          {
            type: "p",
            text: "During the annual Magh Mela, Niranjani's saints and associated institutions keep camps and hold katha and bhandara. Pilgrims who visit the **Bade Hanuman temple** at Kila Ghat are visiting a temple run by a math linked with this akhara. See [Bade Hanuman Mandir](/places/bade-hanuman-mandir).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Where is Niranjani Akhara in Prayagraj?",
        a: "Its headquarters is in Daraganj, near Mori Gate, a short distance from the Sangam.",
      },
      {
        q: "Who is the presiding deity of Niranjani Akhara?",
        a: "Lord Kartikeya, the warrior son of Shiva and Parvati.",
      },
      {
        q: "Is Bade Hanuman temple connected to Niranjani Akhara?",
        a: "The temple is managed by the Baghambari Gaddi math, which is associated with Niranjani Akhara.",
      },
    ],
    sources: [
      { label: "Bade Hanuman Mandir (Wikipedia)", href: "https://en.wikipedia.org/wiki/Bade_Hanuman_Mandir" },
      { label: "Narendra Giri, Baghambari Math (Wikipedia)", href: "https://en.wikipedia.org/wiki/Narendra_Giri" },
    ],
  },

  // ── Mahanirvani ───────────────────────────────────────────────────────────
  {
    slug: "mahanirvani-akhara",
    name: "Mahanirvani Akhara",
    nameHi: "श्री पंचायती अखाड़ा महानिर्वाणी",
    fullName: "Shri Panchayati Akhara Mahanirvani",
    tradition: "shaiva",
    summary: "An ancient Shaiva akhara devoted to Kapil Muni, traditionally the first to bathe among the sanyasis at Prayagraj.",
    lead: "**Mahanirvani Akhara** (महानिर्वाणी अखाड़ा), formally the Shri Panchayati Akhara Mahanirvani, is one of the oldest Shaiva akharas. Its presiding deity is the sage **Kapil Muni**, and at Prayagraj it has traditionally led the sanyasi akharas into the river at the Kumbh bathing processions.",
    glance: {
      deity: "Kapil Muni (Kapila Mahamuni)",
      seat: "Prayagraj (Daraganj); sources differ on its other main centres",
      founded: "Tradition gives 748 or 749 CE; one account says it was formed by sadhus of Atal Akhara",
      snanGroup: "Bathes with Atal Akhara (first Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "The akhara's tradition dates its formal organisation to **748 CE** (some lists say 749 CE). One account says it was formed by seven sanyasis from [Atal Akhara](/discover/akharas/atal-akhara), and that the name Mahanirvani was given near Neel Dhara in Haridwar. The close bond with Atal continues today: the two akharas camp and bathe together.",
          },
          {
            type: "p",
            text: "Mahanirvani is described as a **shastradhari** akhara, one that keeps weapons as a sacred trust from the days when ascetic orders defended pilgrimage routes and temples. It is one of the Panchayati akharas, governed by a council of senior sanyasis rather than by a single hereditary head.",
          },
          {
            type: "p",
            text: "The akhara has a long association with the **Mahakaleshwar Jyotirlinga temple in Ujjain**, one of the most important Shiva temples in India, and is closely involved in the Simhastha Kumbh held there.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Its presiding deity is **Kapil Muni**, the sage traditionally credited with founding the Sankhya school of philosophy, and remembered at Gangasagar, where the Ganga meets the sea. Choosing a sage of knowledge as the ishta devata reflects the akhara's emphasis on scripture and philosophy alongside austerity.",
          },
          {
            type: "p",
            text: "Members are Dashnami sanyasis. Mahanirvani gives **Naga diksha** at the Kumbh, and many of its Mahamandaleshwars are known as teachers of Vedanta.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Mahanirvani Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the 2025 Maha Kumbh, Mahanirvani and Atal formed the **first group** of sanyasi akharas to reach the Sangam on the Amrit Snan days, from about 4 am, before Niranjani with Anand and then Juna with Avahan and Panchagni. Each akhara is given a fixed slot so that the thousands of sadhus can bathe and return safely before the general public bathes.",
          },
          {
            type: "p",
            text: "At the yearly Magh Mela, the akhara does not hold an Amrit Snan, but its saints keep camps and hold satsang on the Mela sands, and its seat in Daraganj is open through the year.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who is the presiding deity of Mahanirvani Akhara?",
        a: "The sage Kapil Muni (Kapila), traditionally the founder of Sankhya philosophy.",
      },
      {
        q: "Which akhara bathes first at the Kumbh in Prayagraj?",
        a: "At the 2025 Maha Kumbh, Mahanirvani and Atal Akhara bathed first among the sanyasi akharas. The Akhara Parishad and the Mela administration fix the order for each Kumbh.",
      },
      {
        q: "How are Mahanirvani and Atal akharas related?",
        a: "One tradition says Mahanirvani was formed by sanyasis from Atal Akhara. The two remain partners and bathe together at the Kumbh.",
      },
    ],
    sources: [{ label: "Mahanirvani Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Mahanirvani_Akhara" }],
  },

  // ── Atal ──────────────────────────────────────────────────────────────────
  {
    slug: "atal-akhara",
    name: "Atal Akhara",
    nameHi: "श्री शंभू पंचायती अटल अखाड़ा",
    fullName: "Shri Shambhu Panchayati Atal Akhara",
    tradition: "shaiva",
    summary: "Counted among the oldest Shaiva akharas, devoted to Lord Ganesha and a close partner of Mahanirvani.",
    lead: "**Atal Akhara** (अटल अखाड़ा), formally the Shri Shambhu Panchayati Atal Akhara, is counted among the oldest of the Shaiva akharas. Its presiding deity is **Lord Ganesha**. It is a smaller akhara than Juna or Niranjani, and it is the long-standing partner of [Mahanirvani Akhara](/discover/akharas/mahanirvani-akhara).",
    glance: {
      deity: "Lord Ganesha",
      seat: "Varanasi in most accounts; sources also mention Patan (Gujarat) and an ashram at Kankhal, Haridwar",
      founded: "Tradition gives 646 or 647 CE, in the Gondwana region",
      snanGroup: "Bathes with Mahanirvani (first Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "Atal means \"unshakeable\". The akhara's tradition dates it to **646 CE**, which would make it one of the very oldest akharas, and places its founding in the **Gondwana** region of central India. The 646 date is older than the dates usually given for Adi Shankaracharya, which is one of many reasons historians treat the akharas' founding years as tradition rather than record.",
          },
          {
            type: "p",
            text: "Atal's bond with Mahanirvani runs deep: one account says Mahanirvani itself was formed by seven sanyasis who came from Atal. The two have shared camps and bathing slots for generations.",
          },
          {
            type: "p",
            text: "Sources differ on where its headquarters is. Most give **Varanasi**, and one names the Sankat Mochan area there; others mention Patan in Gujarat. It also has an ashram at Kankhal in Haridwar.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Atal's presiding deity is **Lord Ganesha**, the remover of obstacles, who is worshipped first in every Hindu rite. The akhara's flag and its sacred weapons are installed with Ganesha's worship at every Mela camp.",
          },
          {
            type: "p",
            text: "It is a Dashnami sanyasi order and one of the six Shaiva akharas that initiate **Naga sadhus**. Being a smaller akhara, its camps are quieter than the great Juna or Niranjani encampments, which many visitors find good for unhurried darshan and conversation.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Atal Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the Kumbh, Atal walks to the Sangam with Mahanirvani. At the 2025 Maha Kumbh, the two formed the first sanyasi group on each Amrit Snan day.",
          },
          {
            type: "p",
            text: "At the yearly Magh Mela, its presence is small: individual saints and their disciples may camp on the sands, but there is no formal akhara procession.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who is the presiding deity of Atal Akhara?",
        a: "Lord Ganesha.",
      },
      {
        q: "Is Atal the oldest akhara?",
        a: "Its tradition dates it to 646 CE, which some writers say makes it the oldest. Avahan Akhara also claims a very early date, and the founding years of all the old akharas are tradition rather than settled history.",
      },
    ],
    sources: [],
  },

  // ── Avahan ────────────────────────────────────────────────────────────────
  {
    slug: "avahan-akhara",
    name: "Avahan Akhara",
    nameHi: "श्री पंचदशनाम आवाहन अखाड़ा",
    fullName: "Shri Panch Dashnam Avahan Akhara",
    tradition: "shaiva",
    summary: "An ancient Shaiva akhara based at Dashashwamedh Ghat, Varanasi, devoted to Dattatreya and Ganesha.",
    lead: "**Avahan Akhara** (आवाहन अखाड़ा), formally the Shri Panch Dashnam Avahan Akhara, is one of the oldest Shaiva akharas by its own tradition. It worships **Guru Dattatreya and Lord Ganesha**, has its main seat at **Dashashwamedh Ghat in Varanasi**, and walks with [Juna Akhara](/discover/akharas/juna-akhara) at the Kumbh.",
    glance: {
      alsoKnownAs: "Awahan Akhara",
      deity: "Guru Dattatreya and Lord Ganesha (Gajanan)",
      seat: "Dashashwamedh Ghat, Varanasi in most accounts; ashram at Rishikesh",
      founded: "Tradition gives 547 CE or 646 CE; reorganised in 1603 by one account",
      snanGroup: "Bathes with Juna and Panchagni (third Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "Avahan means \"invocation\", the calling of the divine into an image or fire. Its tradition gives a very early founding date: **547 CE** in some accounts and **646 CE** in others, with a reorganisation recorded in **1603**. Either way it is counted among the most ancient of the akharas.",
          },
          {
            type: "p",
            text: "Its main seat is usually given as **Dashashwamedh Ghat in Varanasi**, the ghat where the evening Ganga aarti is held. Some writers place its centre in Haridwar instead; it also has an ashram at Rishikesh.",
          },
          {
            type: "p",
            text: "Avahan is a smaller akhara that has long been closely tied to Juna. The two share the same presiding deity, Guru Dattatreya, and walk to the river together.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "The akhara worships **Guru Dattatreya**, the guru of wandering ascetics, together with **Shri Gajanan** (Ganesha). Its members are Dashnami sanyasis, and it is one of the six Shaiva akharas that give **Naga diksha**.",
          },
          {
            type: "p",
            text: "Like every Shaiva akhara, its camp is centred on the akhara flag, the presiding deity, the sacred weapons and the dhuni fire, which the sadhus keep alight day and night.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Avahan Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the 2025 Maha Kumbh, Avahan bathed in the third sanyasi group together with Juna and Panchagni. Its contingent is much smaller than Juna's, but its flag and deity lead its own section of the procession.",
          },
          {
            type: "p",
            text: "At the Magh Mela, its presence is limited to the camps of individual saints; there is no formal akhara procession.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who is the presiding deity of Avahan Akhara?",
        a: "Guru Dattatreya, together with Lord Ganesha (Shri Gajanan).",
      },
      {
        q: "Where is Avahan Akhara's headquarters?",
        a: "Most accounts place it at Dashashwamedh Ghat, Varanasi. Some sources name Haridwar.",
      },
    ],
    sources: [],
  },

  // ── Anand ─────────────────────────────────────────────────────────────────
  {
    slug: "anand-akhara",
    name: "Anand Akhara",
    nameHi: "श्री तपोनिधि पंचायती आनंद अखाड़ा",
    fullName: "Shri Taponidhi Panchayati Anand Akhara",
    tradition: "shaiva",
    summary: "A Shaiva akhara devoted to Surya, the Sun, and the long-standing partner of Niranjani Akhara.",
    lead: "**Anand Akhara** (आनंद अखाड़ा), formally the Shri Taponidhi Panchayati Anand Akhara, is the Shaiva akhara whose presiding deity is **Surya, the Sun**. It is a smaller order than its partner [Niranjani Akhara](/discover/akharas/niranjani-akhara), with which it camps and bathes at the Kumbh.",
    glance: {
      deity: "Surya (the Sun)",
      seat: "Sources differ: most give Nashik (Trimbakeshwar area); others Varanasi or Haridwar",
      founded: "Tradition gives 855 CE in Berar (central India); some lists give 912 CE",
      snanGroup: "Bathes with Niranjani (second Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "Anand means \"bliss\". The akhara's tradition says it was established in **855 CE in Berar**, in central India; other lists give 912 CE. Like Niranjani, it carries the title **Taponidhi** (\"treasure of austerity\"), and the two orders have been partners for centuries.",
          },
          {
            type: "p",
            text: "Sources do not agree on its headquarters. Most place it at **Nashik**, near Trimbakeshwar, where one of the four Kumbh Melas is held; others name Varanasi or Haridwar. It has ashrams in several pilgrimage towns.",
          },
        ],
      },
      {
        id: "belief-and-practice",
        heading: "Belief and practice",
        blocks: [
          {
            type: "p",
            text: "Anand is the only akhara whose presiding deity is **Surya**. Sun worship is one of the five forms of worship (panchayatana) that Adi Shankaracharya is credited with bringing together, and offering water to the rising sun is part of the morning rite at the Sangam for pilgrims and sadhus alike.",
          },
          {
            type: "p",
            text: "It is a Dashnami sanyasi order and one of the six Shaiva akharas that initiate **Naga sadhus**.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Anand Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the 2025 Maha Kumbh, Anand bathed with Niranjani in the second sanyasi group, after Mahanirvani and Atal. At the Magh Mela, individual saints of the akhara may keep camps, but there is no formal procession.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who is the presiding deity of Anand Akhara?",
        a: "Surya, the Sun god.",
      },
      {
        q: "Which akhara is Anand Akhara linked with?",
        a: "Niranjani Akhara. The two camp together and bathe together at the Kumbh.",
      },
    ],
    sources: [],
  },

  // ── Panchagni ─────────────────────────────────────────────────────────────
  {
    slug: "panchagni-akhara",
    name: "Panchagni Akhara",
    nameHi: "श्री पंच अग्नि अखाड़ा",
    fullName: "Shri Panch Agni Akhara (Panchagni Akhara)",
    tradition: "shaiva",
    summary: "The Shaiva akhara of celibate brahmacharis rather than Naga sadhus, devoted to Mata Gayatri.",
    lead: "**Panchagni Akhara** (पंचाग्नि अखाड़ा), also called Agni Akhara, is the Shaiva akhara that is different from all the others: its members are **naishthik brahmacharis** (lifelong celibate students) rather than Naga sadhus, and its presiding deity is **Mata Gayatri**, the goddess of the Gayatri mantra.",
    glance: {
      alsoKnownAs: "Agni Akhara, Panchagiri Akhara",
      deity: "Mata Gayatri",
      seat: "Sources differ (Varanasi, Amarkantak and Junagadh are all named)",
      founded: "Tradition gives 1136 CE; another account gives 1192 CE at Varanasi",
      snanGroup: "Bathes with Juna and Avahan (third Sanyasi group at Prayagraj in 2025)",
    },
    sections: [
      {
        id: "history",
        heading: "History and origins",
        blocks: [
          {
            type: "p",
            text: "The akhara's own account dates it to the **12th century**: **1136 CE** in its tradition, while another account gives **1192 CE at Varanasi**. The name refers to agni, fire, and to the **panchagni** austerity of sitting between five fires (four around the ascetic and the sun above).",
          },
          {
            type: "p",
            text: "Sources do not agree on where its main seat is: Varanasi, Amarkantak and Junagadh are all named. It has long walked with Juna and Avahan at the Kumbh.",
          },
        ],
      },
      {
        id: "brahmacharis",
        heading: "An akhara of brahmacharis",
        blocks: [
          {
            type: "p",
            text: "Six of the seven Shaiva akharas give Naga initiation. **Panchagni does not.** Its members are **brahmacharis**, lifelong celibate students who wear the sacred thread (janeu), are initiated into the **Gayatri mantra**, and keep up Vedic study and ritual. Traditionally its members come from Brahmin families, while in the other six Shaiva akharas caste is not a bar to entry.",
          },
          {
            type: "p",
            text: "The akhara's own description says it puts **brahmacharya and Gayatri worship** first, rather than the ash, dhuni and austerities that mark the Naga akharas. In procession it carries the palanquin of **Mata Gayatri**.",
          },
          {
            type: "p",
            text: "Brahmacharis of the Shankaracharya tradition are linked to the four great maths founded by Adi Shankaracharya, each of which gives its brahmacharis a characteristic name ending, such as -anand, -chaitanya, -swaroop or -prakash.",
          },
        ],
      },
      {
        id: "at-prayagraj",
        heading: "Panchagni Akhara at Prayagraj",
        blocks: [
          {
            type: "p",
            text: "At the 2025 Maha Kumbh, Panchagni bathed in the third sanyasi group, together with Juna and Avahan. Its procession is quieter and more ritual-centred than the Naga contingents, led by the Gayatri palanquin and Vedic chanting.",
          },
          {
            type: "p",
            text: "At the Magh Mela, brahmacharis of the akhara may camp with their teachers, but there is no formal akhara procession.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Panchagni Akhara have Naga sadhus?",
        a: "No. It is the one Shaiva akhara whose members are naishthik brahmacharis (lifelong celibate students) rather than Naga sadhus.",
      },
      {
        q: "Who is the presiding deity of Panchagni Akhara?",
        a: "Mata Gayatri, the goddess of the Gayatri mantra.",
      },
      {
        q: "Is Agni Akhara the same as Panchagni Akhara?",
        a: "Yes. Agni Akhara, Panchagni Akhara and Panchagiri Akhara are names for the same order.",
      },
    ],
    sources: [{ label: "Panchagni (Panchagiri) Akhara website", href: "https://panchagniakhara.com/" }],
  },
];
