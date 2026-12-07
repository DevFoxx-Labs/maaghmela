/**
 * The akharas overview page: what an akhara is, its history, the 13 orders, how they are
 * organised, Naga sadhus, the Amrit Snan, and what visitors find at the Magh Mela.
 * Accuracy rules: see `akharas.ts`. No Mela dates here (they live in `edition.ts`).
 */
import { melaEdition } from "./edition.ts";
import { AKHARAS_PATH, akharaGeneralSources, akharaPath, akharaTraditions, akharas, type AkharaTradition } from "./akharas.ts";
import { AKHARAS_LABEL } from "./akhara-guide.ts";
import { sections } from "./sections.ts";
import type { Block, Guide } from "./types.ts";
import type { Story } from "./story.ts";

const year = melaEdition.year;

/** One table per tradition, built from the akhara records so names and links never drift. */
function traditionTable(t: AkharaTradition): Block {
  return {
    type: "table",
    caption: akharaTraditions[t].label,
    head: ["Akhara", "Presiding deity", "Main seat"],
    rows: akharas
      .filter((a) => a.tradition === t)
      .map((a) => [`[${a.name}](${akharaPath(a.slug)})`, a.glance.deity, a.glance.seat]),
  };
}

export const akharasGuide: Guide = {
  path: AKHARAS_PATH,
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: "Living traditions",
  title: "The Akharas: India's ancient orders of ascetics",
  metaTitle: `Akharas at Magh Mela ${year} & Kumbh: All 13 Explained`,
  description:
    "What an akhara is, its history from Adi Shankaracharya to today, all 13 akharas, Naga sadhus, the Amrit Snan, and what you will see at the Magh Mela, Prayagraj.",
  lead: "An **akhara** (अखाड़ा) is a monastic order of Hindu ascetics: a brotherhood of sadhus with its own deity, flag, rules, leaders and property, organised so that renunciates can live, pray, travel and, in older times, defend themselves together. **Thirteen akharas** are recognised by the **Akhil Bharatiya Akhara Parishad**: seven Shaiva, three Vaishnava, and three Udasin and Nirmal. They are the heart of the Kumbh Mela at Prayagraj; at the yearly Magh Mela they are present on a smaller scale, alongside other great camps of saints.",
  updated: "2026-12-06",
  factCheck: {
    checkedOn: null,
    sources: [
      ...akharaGeneralSources,
      { label: "Mauni Amavasya 2026 at the Magh Mela (All India Radio News)", href: "https://www.newsonair.gov.in/devotees-take-holy-dip-in-the-rivers-on-mauni-amavasya-in-prayagraj/" },
      { label: "2025 Prayag Maha Kumbh Mela (Wikipedia)", href: "https://en.wikipedia.org/wiki/2025_Prayag_Maha_Kumbh_Mela" },
      { label: "Magh Mela 2026 land allotment: Dandi Bada, Acharya Bada, Khak Chowk (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
    ],
  },
  sections: [
    // ── 1 ──
    {
      id: "what-is-an-akhara",
      heading: "What is an akhara?",
      blocks: [
        {
          type: "p",
          text: "In everyday Hindi, an akhara is a **wrestling ground**: the patch of soft earth where young men train their bodies under a guru. The same word came to be used for the orders of **sadhus** (ascetics), because they too were trained bodies of men, living together under discipline and, for many centuries, skilled with weapons. Today, when people at the Mela say \"akhara\", they mean the order itself, not a building.",
        },
        {
          type: "p",
          text: "Each akhara is a complete small world. It has:",
        },
        {
          type: "ul",
          items: [
            "**A presiding deity** (ishta devata), such as Guru Dattatreya for Juna Akhara or Lord Kartikeya for Niranjani.",
            "**A sacred flag** (dharma dhwaja), raised at its camp to mark the start of a Mela.",
            "**Sacred weapons** (shastra), from the days when ascetics defended temples and pilgrim routes, still worshipped and carried in procession.",
            "**A sacred fire** (dhuni), which the sadhus of most orders keep burning day and night.",
            "**A constitution and a council** that elect its officers, admit and expel members, and manage its property.",
            "**Lineages of gurus and disciples**: every member is initiated by a guru and belongs to a line of teachers.",
            "**Ashrams, maths and temples** across India, with a main seat, often in Varanasi, Prayagraj, Haridwar, Ayodhya, Ujjain or Nashik.",
          ],
        },
        {
          type: "p",
          text: "An akhara is therefore part monastery, part university, part guild and part regiment. Its members include **Naga sadhus**, who renounce even clothing; clothed sanyasis and bairagis; scholars and teachers; and the senior saints called **Mahamandaleshwars**, who lead thousands of lay disciples.",
        },
      ],
    },
    // ── 2 ──
    {
      id: "history",
      heading: "A short history of the akharas",
      blocks: [
        {
          type: "p",
          text: "**Adi Shankaracharya and the Dashnami order.** Tradition credits the philosopher **Adi Shankaracharya** (usually dated to the 8th century CE) with organising Hindu renunciates into the **Dashnami** (\"ten names\") order, and with founding four great maths at the four corners of India: Jyotirmath, Sringeri, Dwarka and Puri. Every Shaiva sanyasi carries one of the ten names: **Giri, Puri, Bharati, Saraswati, Tirtha, Ashrama, Van, Aranya, Parvat and Sagar**.",
        },
        {
          type: "p",
          text: "**Ascetics with weapons.** In the centuries that followed, pilgrimage routes and temples were often unsafe, and some groups of sanyasis organised themselves to defend them. These became the **akharas**, with the **Naga** ascetics as their fighting core. The akharas' own traditions date their founding to between the 6th and 12th centuries CE (Atal to 646, Mahanirvani to 748, Niranjani to 904, Juna to 1145 and so on). Historians treat these years as tradition, since written records from that time are scarce. By the 17th and 18th centuries, armed Naga ascetics were a real military force: they fought as mercenaries for regional rulers, guarded trade routes and, at times, clashed with each other over precedence at the Kumbh bathing places.",
        },
        {
          type: "p",
          text: "**The Vaishnava Anis.** Vaishnava ascetics organised in response. In the 18th century, under **Swami Balanand** of Galta near Jaipur, the **Ramanandi** Bairagis formed three armed divisions called **Anis**: Nirmohi, Digambar and Nirvani. Historians date this to around 1720 or 1749.",
        },
        {
          type: "p",
          text: "**The Udasin and Nirmal akharas.** The **Udasins**, who follow **Sri Chand**, the ascetic son of Guru Nanak, organised a central Panchayati Akhara at Prayagraj in the late 18th or early 19th century (the akhara gives 1825). A breakaway formed the **Naya Udasin Akhara** in 1846. The **Nirmal Akhara** of the Nirmala scholar-ascetics, who revere the Guru Granth Sahib, was constituted in the mid-19th century.",
        },
        {
          type: "p",
          text: "**From swords to councils.** Under British rule the akharas' armed role faded. Their weapons became sacred objects, and their energy turned to property, teaching, charity and the great Melas. Disputes over who would bathe first at the Kumbh continued, however. After a deadly crowd crush at the **1954 Kumbh** in Allahabad (now Prayagraj), the akharas came together to form the **Akhil Bharatiya Akhara Parishad**, a joint council that decides questions such as the order of bathing.",
        },
      ],
    },
    // ── 3 ──
    {
      id: "how-many",
      heading: "How many akharas are there?",
      blocks: [
        {
          type: "p",
          text: "The Akhil Bharatiya Akhara Parishad recognises **13 akharas**. This is the number used for the Kumbh at Prayagraj, Haridwar, Ujjain and Nashik, and the Mela administration allots camp land and bathing slots to these thirteen. They fall into three families:",
        },
        {
          type: "ul",
          items: [
            `**7 Shaiva (Sanyasi) akharas**: ${akharaTraditions.shaiva.summary}`,
            `**3 Vaishnava (Bairagi) akharas**: ${akharaTraditions.vaishnava.summary}`,
            `**3 Udasin and Nirmal akharas**: ${akharaTraditions.udasin.summary}`,
          ],
        },
        traditionTable("shaiva"),
        traditionTable("vaishnava"),
        traditionTable("udasin"),
        {
          type: "p",
          text: "The count is not frozen. The **Kinnar Akhara**, founded in 2015 by the transgender community, has taken part in the Kumbh bathing processions together with Juna Akhara since 2019, and some writers call it a fourteenth akhara, though the Parishad's list remains thirteen. In recent years the Vaishnava akharas (2024) and the Udasin and Nirmal akharas (2025) have also formed councils of their own, while still bathing in the Parishad's order at the Kumbh.",
        },
      ],
    },
    // ── 4 ──
    {
      id: "three-traditions",
      heading: "The three traditions",
      blocks: [
        {
          type: "p",
          text: "**Shaiva akharas (sanyasis).** The seven Shaiva akharas, Juna, Niranjani, Mahanirvani, Atal, Avahan, Anand and Panchagni, belong to Adi Shankaracharya's Dashnami order and are devoted to **Shiva**, though each has its own presiding deity. Sanyasis wear saffron or ochre or, as Nagas, nothing but ash; they wear rudraksha beads and three horizontal lines of ash (tripundra) on the forehead. Six of the seven give **Naga diksha**; **Panchagni** is the exception, an akhara of celibate brahmacharis devoted to Mata Gayatri.",
        },
        {
          type: "p",
          text: "**Vaishnava akharas (bairagis).** The three Vaishnava akharas, Nirmohi Ani, Digambar Ani and Nirvani Ani, belong to the **Ramanandi** tradition and are devoted to **Rama and Sita**, with **Hanuman** as the ideal devotee; their flag is the Kapidhwaj, the Hanuman banner. Bairagis (\"those without attachment\") wear white or saffron, tulsi beads and a tall Vaishnava tilak. Each Ani is a federation of smaller akharas and **khalsas**, groups of sadhus who live and travel together under a mahant. They have armed Naga Bairagis, but these do not go unclothed in procession.",
        },
        {
          type: "p",
          text: "**Udasin and Nirmal akharas.** Bada Udasin, Naya Udasin and Nirmal stand between the Sikh and wider Hindu traditions. The two Udasin akharas follow **Sri Chand**, son of Guru Nanak, and honour the Guru Granth Sahib alongside Hindu scriptures and the five deities. The Nirmal Akhara places the **Guru Granth Sahib** at the centre of its worship. The **Bada Udasin Akhara's main ashram is in Prayagraj**.",
        },
      ],
    },
    // ── 5 ──
    {
      id: "inside-an-akhara",
      heading: "Inside an akhara: ranks and offices",
      blocks: [
        {
          type: "p",
          text: "Most akharas are **Panchayati**: governed by councils of senior members, not by a single hereditary head. Titles differ from order to order, but these are the ones you will hear most often at the Mela:",
        },
        {
          type: "table",
          caption: "Common ranks and offices in an akhara",
          head: ["Title", "What it means"],
          rows: [
            ["**Acharya Mahamandaleshwar**", "The senior spiritual head of the akhara. Gives initiation (diksha), including Naga initiation."],
            ["**Mahamandaleshwar**", "A senior saint and teacher with his or her own disciples and ashrams, installed by the akhara in a ceremony called pattabhishek."],
            ["**Shri Mahant / Mahant**", "Administrative heads of the akhara or of one of its divisions, maths or temples."],
            ["**Sabhapati, secretaries**", "Elected officers who represent the akhara's council and manage its affairs."],
            ["**Thanapati**", "Keeps order in the camp and checks the background of candidates before initiation."],
            ["**Ramta Panch**", "In Juna Akhara, a roving council that travels with and guards the akhara's deity."],
            ["**Pujari, Kothari, Bhandari**", "The priest of the akhara's deity, the keeper of accounts, and the keeper of stores or kitchen."],
            ["**Panch / Shree Panch**", "The council of senior members (often five) who settle disputes and decide on admission and expulsion."],
          ],
        },
        {
          type: "p",
          text: "Large akharas are further divided into **marhis** or **davas** (divisions by lineage), each with its own mahants. In Juna Akhara, officers of each division are elected afresh at every Kumbh.",
        },
      ],
    },
    // ── 6 ──
    {
      id: "naga-sadhus",
      heading: "Naga sadhus: who they are and how they are initiated",
      blocks: [
        {
          type: "p",
          text: "**Naga sadhus** are the ascetics most associated with the akharas: men (and in some akharas women) who have renounced home, family, possessions and, in the Shaiva akharas, even clothing. They cover their bodies in **vibhuti** (sacred ash), wear their hair in **jata** (long matted locks) and carry tridents, swords or spears. Most live in akhara ashrams, Himalayan retreats or forest hermitages between Melas, and appear in large numbers only at the Kumbh.",
        },
        {
          type: "p",
          text: "Becoming a Naga is a long process. The steps vary by akhara, but are commonly described like this:",
        },
        {
          type: "ol",
          items: [
            "**Years of service as a brahmachari**: the aspirant lives with a guru, serves the akhara and is tested for his commitment.",
            "**Background check**: the akhara's officers (in Juna and Niranjani, the Thanapati and senior mahants) investigate each candidate. Many are turned away; in 2025 dozens of candidates were found unfit in Juna and Niranjani alone.",
            "**Renunciation rites**: the candidate's head is shaved, he performs rites that mark the death of his old life (commonly reported to include performing his own pind daan, the rite for the departed), and he takes part in the **viraja homa**, a fire rite led by the Acharya Mahamandaleshwar.",
            "**Naga diksha**: the final initiation is given under the akhara's flag at a Kumbh, and is completed with the Amrit Snan. At Prayagraj it is traditionally tied to **Mauni Amavasya**.",
          ],
        },
        {
          type: "p",
          text: "Naga initiation is given only at the **Kumbh** (including the Ardh Kumbh), not at the yearly Magh Mela. A popular tradition gives Nagas a name by the city of their initiation: those initiated at Prayagraj are called **Raj Rajeshwar**, at Haridwar **Barfani**, at Ujjain **Khooni** and at Nashik **Khichdiya** Nagas.",
        },
        {
          type: "p",
          text: "Women too take sanyas in the akharas. **Sanyasinis** of Juna Akhara are the most visible, and several akharas have installed women as Mahamandaleshwars.",
        },
      ],
    },
    // ── 7 ──
    {
      id: "amrit-snan",
      heading: "Chhavni Pravesh and the Amrit Snan",
      blocks: [
        {
          type: "p",
          text: "At a **Kumbh** or **Ardh Kumbh**, each akhara enters the Mela area in a grand procession called the **Chhavni Pravesh** (\"entry into the camp\"; formerly called Peshwai), with its deity, flag, elephants, horses, chariots and bands. It then raises its **dharma dhwaja**, which marks the start of its Mela.",
        },
        {
          type: "p",
          text: "On the main bathing days, the akharas walk to the Sangam in a fixed order and bathe **before the general public**. This is the **Amrit Snan**. It was long called the **Shahi Snan** (\"royal bath\"), a name traced to the late 18th or early 19th century. For the 2025 Maha Kumbh the Akhara Parishad renamed it the Amrit Snan, and renamed the Peshwai procession the Chhavni Pravesh.",
        },
        {
          type: "p",
          text: "The order is set by the Akhara Parishad with the Mela administration, and each akhara gets a timed slot. At the **2025 Maha Kumbh** in Prayagraj it was:",
        },
        {
          type: "ol",
          items: [
            "**Sanyasi akharas, from about 4 am**, in three groups: [Mahanirvani](/discover/akharas/mahanirvani-akhara) with [Atal](/discover/akharas/atal-akhara); then [Niranjani](/discover/akharas/niranjani-akhara) with [Anand](/discover/akharas/anand-akhara); then [Juna](/discover/akharas/juna-akhara) with [Avahan](/discover/akharas/avahan-akhara) and [Panchagni](/discover/akharas/panchagni-akhara).",
            "**Vaishnava akharas**: [Nirvani Ani](/discover/akharas/nirvani-ani-akhara), [Digambar Ani](/discover/akharas/digambar-ani-akhara) and [Nirmohi Ani](/discover/akharas/nirmohi-ani-akhara) (reports differ on their order on different days).",
            "**Udasin and Nirmal akharas**: [Naya Udasin](/discover/akharas/naya-udasin-akhara), [Bada Udasin](/discover/akharas/bada-udasin-akhara), and finally [Nirmal](/discover/akharas/nirmal-akhara), which left the Sangam after 3 pm.",
          ],
        },
        {
          type: "p",
          text: "Precedence at the bath was fiercely contested in the past, and there were violent clashes between orders at Kumbh Melas in the 18th and 19th centuries. The fixed order and timetable are the reason today's processions pass peacefully.",
        },
      ],
    },
    // ── 8 ──
    {
      id: "at-the-magh-mela",
      heading: "Akharas at the Magh Mela",
      blocks: [
        {
          type: "p",
          text: "The **Magh Mela** is held at the Sangam every year, and the **Kumbh** every twelve years (with the Ardh Kumbh at six). This makes a big difference to what you will see:",
        },
        {
          type: "table",
          caption: "Akharas at the Kumbh and at the Magh Mela",
          head: ["What happens", "Kumbh / Ardh Kumbh", "Magh Mela (every year)"],
          rows: [
            ["All 13 akharas camp in full strength", "Yes", "No: smaller camps of individual saints and institutions"],
            ["Chhavni Pravesh processions", "Yes", "Not in the Kumbh form"],
            ["Formal Amrit Snan in the Parishad's order", "Yes", "No"],
            ["Naga initiation", "Yes", "No"],
            ["Saints' camps, satsang, katha, bhandara", "Yes", "Yes: a central part of the Mela"],
          ],
        },
        {
          type: "p",
          text: "At the Magh Mela the heart of the Mela is the **Kalpvas** and the daily bath, and the saints are present through their camps. Besides the camps of akhara saints and Mahamandaleshwars, three great blocks of saints have their own areas, and the Mela administration allots them land first, before other organisations:",
        },
        {
          type: "ul",
          items: [
            "**Dandi Bada** (दंडी बाड़ा): the camps of **Dandi Swamis**, sanyasis of the Shankaracharya tradition who carry a staff (danda). They are traditionally the first to receive land and to perform the bhoomi pujan.",
            "**Acharya Bada** (आचार्य बाड़ा): the camps of the **acharyas** (heads) of the Vaishnava sampradayas and their followers.",
            "**Khak Chowk** (खाक चौक): a large area of mostly **Vaishnava Bairagi** sadhus and khalsas, with its own management committee.",
          ],
        },
        {
          type: "p",
          text: "Akhara saints also take part in the main baths. On **Mauni Amavasya** at the 2026 Magh Mela, All India Radio reported that saints of many akharas, including the Kinnar Akhara, bathed at the Sangam. Some groups of saints have also announced their own procession-style \"parva snan\" for Magh Mela bathing days; whether and how these take place varies from year to year, so follow the Mela administration's announcements on the day.",
        },
        {
          type: "p",
          text: "For **Kalpvasis**, the akhara and saints' camps are part of daily life: many spend their afternoons listening to katha and pravachan there. See [The Kalpvas Vow](/discover/kalpvas), and the [Snan Parva Calendar](/snan-dates) for the bathing days.",
        },
      ],
    },
    // ── 9 ──
    {
      id: "visiting",
      heading: "Visiting an akhara camp",
      blocks: [
        {
          type: "p",
          text: "Akhara and saints' camps are not tourist attractions; they are the homes and temples of people who have given up ordinary life. Most welcome respectful visitors, and many hold open satsang and free bhandara. A few simple courtesies go a long way:",
        },
        {
          type: "ul",
          items: [
            "**Take off your shoes** where others do, and dress modestly.",
            "**Ask before you photograph anyone**, especially Naga sadhus. If someone says no, put the camera away. Never photograph or film someone in a way that would embarrass them.",
            "**Never touch the dhuni, the akhara's flag, the deity or the sacred weapons**, and don't step over the dhuni or sit with your feet towards it.",
            "**Accept prasad with your right hand**, and eat what you take at a bhandara.",
            "**Give donations only at the camp's own counter or to a known organiser.** Don't hand money to people who demand it in the name of an akhara, and don't pay for \"blessings\" on the road.",
            "**Stay out of the way of processions**, and follow police instructions on snan days. Processions move quickly and crowds build behind them.",
            "**Keep children close** and agree a meeting point. See the [Safety Desk](/help).",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Beware of fakes",
          text: "Every Mela sees people dressed as sadhus who ask for money, and fake social-media pages selling \"akhara stays\" or \"VIP darshan\". Akharas don't sell darshan. If you are cheated online, call **1930** or report at [cybercrime.gov.in](https://cybercrime.gov.in).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How many akharas are there in the Kumbh?",
      a: "Thirteen akharas are recognised by the Akhil Bharatiya Akhara Parishad: seven Shaiva, three Vaishnava, and three Udasin and Nirmal. The Kinnar Akhara takes part with Juna Akhara, and some writers count it as a fourteenth.",
    },
    {
      q: "Which is the largest akhara?",
      a: "Juna Akhara, with the largest number of Naga sadhus and Mahamandaleshwars.",
    },
    {
      q: "Which akharas have their headquarters in Prayagraj?",
      a: "Niranjani and Mahanirvani akharas are based in Daraganj, and the Bada Udasin Akhara's main ashram is in Krishna Nagar, Kydganj.",
    },
    {
      q: "Do the akharas take the Amrit Snan at the Magh Mela?",
      a: "The formal Amrit Snan, with all 13 akharas bathing in the Parishad's order, is a Kumbh and Ardh Kumbh tradition. At the yearly Magh Mela, saints of many akharas camp and bathe on the main snan days, but not in the Kumbh form.",
    },
    {
      q: "What is the difference between Shahi Snan and Amrit Snan?",
      a: "They are the same bath. 'Shahi Snan' (royal bath) was the older name; at the 2025 Maha Kumbh the Akhara Parishad renamed it 'Amrit Snan' (nectar bath).",
    },
    {
      q: "Can women join an akhara?",
      a: "Yes. Several akharas initiate women as sanyasinis, Juna Akhara most visibly, and some have installed women as Mahamandaleshwars.",
    },
    {
      q: "What does 'Panchayati' mean in an akhara's name?",
      a: "That the akhara is governed by a council (panchayat) of senior members rather than by one hereditary head.",
    },
  ],
  related: [
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam" },
    { label: sections.snan.label, href: sections.snan.href, description: "The main bathing days of the Magh Mela" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Customs to honour, crowd and river safety" },
  ],
};

/**
 * The overview in the story layout. Every number comes from the akhara records, so the tiles
 * can never disagree with the 13 pages. The text itself is the guide above, unchanged.
 */
export function akharasStory(): Story {
  const count = (t: AkharaTradition) => akharas.filter((a) => a.tradition === t).length;
  return {
    guide: akharasGuide,
    altName: { text: "अखाड़े", lang: "hi" },
    badges: [`${akharas.length} recognised orders`, `${Object.keys(akharaTraditions).length} traditions`],
    tone: "maroon",
    facts: [
      { icon: "count", label: "Shaiva (Sanyasi)", value: `${count("shaiva")} akharas, devoted to Shiva` },
      { icon: "count", label: "Vaishnava (Bairagi)", value: `${count("vaishnava")} Anis, devoted to Rama and Sita` },
      { icon: "count", label: "Udasin and Nirmal", value: `${count("udasin")} akharas, linked to Sri Chand and the Sikh Gurus' teaching` },
      { icon: "council", label: "Joint council", value: "Akhil Bharatiya Akhara Parishad, formed after the 1954 Kumbh" },
      {
        icon: "magh",
        label: "At the yearly Magh Mela",
        value: "Smaller camps of saints, satsang and bhandara. The formal Amrit Snan, Chhavni Pravesh and Naga initiation are Kumbh traditions.",
        feature: true,
      },
    ],
    chapters: akharasGuide.sections,
    courtesies: null,
  };
}

export { AKHARAS_LABEL };
