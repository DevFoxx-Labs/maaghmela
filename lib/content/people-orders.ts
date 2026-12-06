/**
 * People pages: saints, ascetics and vow-keepers. Accuracy and privacy rules: see `people.ts`.
 * Links to other pages use their paths directly (checked by `pnpm check:content`).
 */
import type { PersonEntry } from "./people.ts";

export const sacredOrderPeople: PersonEntry[] = [
  // ── Kalpvasis ─────────────────────────────────────────────────────────────
  {
    slug: "kalpvasis",
    kind: "community",
    group: "sacred-orders",
    name: "Kalpvasis",
    nameHi: "कल्पवासी",
    summary: "Householders, many of them elderly couples, who live by the Sangam for the month of Magh under a vow of austerity.",
    lead: "**Kalpvasis** (कल्पवासी) are the pilgrims who keep **Kalpvas**: they leave home, live in a simple tent by the Sangam for the month of Magh, bathe in the river every morning, eat little, and spend the day in prayer, katha and charity. Most are **householders, not monks**, often older couples from the villages and small towns of eastern Uttar Pradesh, Bihar and neighbouring states. More than anyone else, they are the people of the Magh Mela: the akharas dominate the Kumbh, but the yearly Magh Mela is the Kalpvasis' Mela.",
    glance: {
      alsoKnownAs: "Kalpwasi, Kalpvasi family",
      tradition: "Householders of every Hindu tradition; most are Vaishnava or Smarta families",
      whereAtMela: "Tent camps across the Mela sectors, many with their family's teerth purohit (Prayagwal) or in a saint's camp",
      whenPresent: "The whole Kalpvas month, traditionally from Paush Purnima to Maghi Purnima",
      recognise: "Simple white or plain clothes and shawls, a straw-floored tent with a tulsi plant and sprouting barley at the door, a brass lota for the morning bath",
    },
    sections: [
      {
        id: "who-they-are",
        heading: "Who the Kalpvasis are",
        blocks: [
          {
            type: "p",
            text: "Kalpvas is a vow taken by ordinary people. A Kalpvasi may be a retired schoolteacher, a farmer, a shopkeeper or a homemaker. Many are past sixty, having handed the running of the house to their children. Husbands and wives often keep the vow together, and widows and widowers come alone or with relatives.",
          },
          {
            type: "p",
            text: "Families return **year after year**, and a widely held tradition says the vow should be kept for **twelve years** in a row. Some families have camped with the same teerth purohit for generations, and the purohit's registers may record their grandparents' and great-grandparents' visits.",
          },
          {
            type: "p",
            text: "There is no official count. News reports put the number of Kalpvasis in the lakhs each year: in 2026 one organiser of the Sangam aarti estimated around five lakh. Treat any single figure as an estimate.",
          },
        ],
      },
      {
        id: "a-kalpvasi-day",
        heading: "A Kalpvasi's day",
        blocks: [
          {
            type: "ol",
            items: [
              "**Before sunrise**: the bath in the Ganga or at the Sangam, offering water to the rising sun. Many bathe more than once a day.",
              "**Morning**: puja in the tent, often at a small altar with a tulsi plant, and japa (repeating a mantra).",
              "**Midday**: one simple, sattvic meal, usually cooked by the Kalpvasis themselves. Many eat only once a day.",
              "**Afternoon**: katha, pravachan and satsang in the camps of saints. This is where the Kalpvasis meet the [saints' camps](/people/dandi-sanyasis) of the Mela.",
              "**Evening**: aarti at the river, then rest on the ground or on straw rather than a bed.",
            ],
          },
          {
            type: "p",
            text: "Each family keeps the disciplines in its own way. Read [The Kalpvas Vow](/discover/kalpvas) for the rules, when the month starts and ends, and how families arrange their stay.",
          },
        ],
      },
      {
        id: "with-their-purohit",
        heading: "Kalpvasis and their purohit",
        blocks: [
          {
            type: "p",
            text: "Traditionally a Kalpvasi family stays in the camp of its **teerth purohit**, the hereditary pilgrimage priest of Prayag (see [Prayagwals](/people/prayagwals)). The purohit arranges the plot and tent, guides the **sankalp** (the formal resolve at the start of the vow) and the rites on the main bathing days, and records the family's visit in his register. Other families stay in the camps of saints, religious trusts or social organisations.",
          },
          {
            type: "p",
            text: "At the end of the month many Kalpvasis give **daan** (gifts) to their purohit and to the needy, sometimes including the bedding and vessels they used, and take home Ganga water and the sprouted barley as prasad.",
          },
        ],
      },
      {
        id: "health-and-cold",
        heading: "Cold, crowds and care",
        blocks: [
          {
            type: "p",
            text: "January nights at the Sangam are cold and foggy, and many Kalpvasis are elderly. Families who visit a Kalpvasi relative often bring warm bedding, medicines and a phone charger, and check on them after the big snan days.",
          },
          {
            type: "callout",
            tone: "info",
            title: "If you are visiting an elderly Kalpvasi",
            text: "Note their sector, camp name and the nearest landmark, save the [Safety Desk](/help) numbers on their phone, and agree a meeting point for snan days. The Mela hospitals and medical camps treat cold-related illness free of charge.",
          },
        ],
      },
    ],
    etiquette: [
      "**Ask before you photograph** a Kalpvasi or the inside of a tent. Many are elderly people at prayer, not performers.",
      "**Don't enter a tent uninvited**, and take off your shoes if you are invited in.",
      "**Keep your voice low near the camps** in the early morning and at night.",
      "If you want to help, **give through the camp's organisers** or to the Mela's relief counters, not to people who ask for money on behalf of Kalpvasis.",
    ],
    faqs: [
      {
        q: "Are Kalpvasis monks?",
        a: "No. Most Kalpvasis are householders who keep a month-long vow and then go home. Monks and ascetics live in the akhara and saints' camps.",
      },
      {
        q: "Can anyone become a Kalpvasi?",
        a: "Yes. Kalpvas is a personal vow open to any devotee. Families usually arrange it through their teerth purohit or a religious camp. See The Kalpvas Vow page for how to arrange it.",
      },
      {
        q: "How many Kalpvasis come to the Magh Mela?",
        a: "There is no official count. News reports estimate several lakh each year.",
      },
    ],
    sources: [
      { label: "Magh Purnima 2026: Kalpvas ends (Devdiscourse)", href: "https://www.devdiscourse.com/article/law-order/3789578-magh-purnima-around-210-crore-devotees-take-holy-dip-in-ganga-at-prayagraj" },
    ],
    related: [
      { label: "The Kalpvas Vow", href: "/discover/kalpvas", description: "The rules, the month and how to arrange a stay" },
      { label: "Prayagwals", href: "/people/prayagwals", description: "The hereditary priests who host Kalpvasi families" },
      { label: "Paush Purnima", href: "/snan-dates/paush-purnima", description: "The bathing day when Kalpvas traditionally begins" },
    ],
  },

  // ── Dandi sanyasis ────────────────────────────────────────────────────────
  {
    slug: "dandi-sanyasis",
    kind: "community",
    group: "sacred-orders",
    name: "Dandi Sanyasis",
    nameHi: "दंडी संन्यासी",
    summary: "Sanyasis of the Shankaracharya tradition who carry a sacred staff, the danda. Their camps form the Dandi Bada.",
    lead: "**Dandi Sanyasis** (दंडी संन्यासी), or **Dandi Swamis**, are renunciates of the Dashnami order of **Adi Shankaracharya** who carry a sacred wooden staff, the **danda**, given at initiation. At the Magh Mela their camps together form the **Dandi Bada** (दंडी बाड़ा), one of the three great traditional blocks of saints, alongside the [Acharya Bada](/people/acharya-bada) and [Khak Chowk](/people/khak-chowk).",
    glance: {
      alsoKnownAs: "Dandi Swami, Dandi Bada (their camps)",
      tradition: "Shaiva / Advaita, Dashnami order of Adi Shankaracharya",
      whereAtMela: "The Dandi Bada block of camps; ask at any information point for its sector",
      whenPresent: "Through the Mela, and in procession on the main bathing days",
      recognise: "Saffron or ochre robes, a shaven head, and a staff (often wrapped in ochre cloth) held upright and never laid on the ground carelessly",
    },
    sections: [
      {
        id: "the-danda",
        heading: "The danda",
        blocks: [
          {
            type: "p",
            text: "The word **danda** means a staff, and is linked to a root meaning \"to restrain\". It stands for the renunciate's control of body, speech and mind. In the Dandi tradition it is not a walking stick but a sacred object: it is given by the guru at initiation, worshipped daily, kept covered except during puja, and held so that it does not rest carelessly on the ground. Accounts describe it as a symbol of Vishnu or of Brahman, and the number of knots in the bamboo is said to matter.",
          },
          {
            type: "p",
            text: "Because of this, **no one else touches a Dandi Swami's danda**, and devotees are traditionally asked not to touch the Dandi Swami himself.",
          },
        ],
      },
      {
        id: "who-they-are",
        heading: "Who becomes a Dandi",
        blocks: [
          {
            type: "p",
            text: "Of the ten Dashnami names (Giri, Puri, Bharati, Saraswati, Tirtha, Ashrama, Van, Aranya, Parvat and Sagar), the Dandi sanyasis mostly carry **Saraswati, Tirtha and Ashrama**, and some **Bharati**. Sources differ on the exact list. Traditionally the danda is given only to men of **Brahmin** birth who have left family life, and many take it after passing through the earlier stages of life. Other castes may become sanyasis in the Dashnami order, but not Dandis.",
          },
          {
            type: "p",
            text: "Tradition holds that **Adi Shankaracharya** was himself a Dandi sanyasi, and the heads of the Shankaracharya maths are chosen from among Dandis. See [Shankaracharyas](/people/shankaracharyas).",
          },
          {
            type: "p",
            text: "Dandis are distinct from the [Naga sadhus](/people/naga-sadhus) of the Shaiva akharas, although both belong to the wider Dashnami order. Dandis keep strict rules of ritual purity, and most live in maths and ashrams in Varanasi, Prayagraj and other tirthas.",
          },
        ],
      },
      {
        id: "dandi-bada",
        heading: "The Dandi Bada at the Magh Mela",
        blocks: [
          {
            type: "p",
            text: "The **Dandi Bada** is the block of camps of Dandi sanyasis and their followers. Together with the Acharya Bada, Khak Chowk and the [Prayagwals](/people/prayagwals), it is one of the traditional main groups of the Magh Mela, and the Mela administration allots it land soon after the akharas, before other organisations. Dandi sanyasis have their own councils, which speak for them in dealings with the administration.",
          },
          {
            type: "p",
            text: "In the camps you will find daily puja, Vedic recitation, discourses on Vedanta, and bhandara. Kalpvasis often visit for satsang in the afternoon.",
          },
        ],
      },
    ],
    etiquette: [
      "**Never touch a Dandi Swami's danda**, and don't reach out to touch the Swami himself. Bow with folded hands instead.",
      "**The traditional greeting** to a sanyasi is *Om Namo Narayanaya*.",
      "**Ask before photographing**, and don't photograph during puja.",
      "Offer **dakshina or food only through the camp**, with your right hand.",
    ],
    faqs: [
      {
        q: "What is the difference between a Dandi Swami and a Naga sadhu?",
        a: "Both belong to the Dashnami order of Adi Shankaracharya. Dandis carry a sacred staff, wear robes, and keep strict rules of ritual purity; Naga sadhus belong to the fighting akharas, renounce clothing and cover their bodies in ash.",
      },
      {
        q: "Why can't devotees touch a Dandi Swami?",
        a: "The Dandi keeps strict rules of ritual purity, and his danda is a sacred object given by his guru. Touching either is avoided out of respect.",
      },
    ],
    sources: [
      { label: "Spiritual gurus: Dandi Bada (Maha Kumbh 2025, official site)", href: "https://kumbh.gov.in/en/spiritualgurus" },
      { label: "Mahakumbh 2025: Dandi Swami, who is not to be touched (India TV)", href: "https://www.indiatvnews.com/uttar-pradesh/mahakumbh-2025-meet-dandi-swami-who-is-forbidden-to-be-touched-by-devotees-2025-01-21-972302" },
      { label: "Historical view of the Swami tradition (AHYMSIN)", href: "https://www.ahymsin.org/historical-view-of-the-swami-tradition-sanyasa/" },
    ],
    related: [
      { label: "Shankaracharyas", href: "/people/shankaracharyas", description: "The heads of the maths of Adi Shankaracharya" },
      { label: "The Akharas", href: "/discover/akharas", description: "The 13 orders of ascetics" },
      { label: "Titles and terms", href: "/people/titles", description: "Mahant, Mahamandaleshwar, Jagadguru and more" },
    ],
  },

  // ── Acharya Bada ──────────────────────────────────────────────────────────
  {
    slug: "acharya-bada",
    kind: "community",
    group: "sacred-orders",
    name: "Acharya Bada",
    nameHi: "आचार्य बाड़ा",
    summary: "The block of camps of the heads (acharyas) of the Vaishnava traditions and their followers.",
    lead: "The **Acharya Bada** (आचार्य बाड़ा) is the part of the Magh Mela where the **acharyas** (heads and teachers) of the **Vaishnava sampradayas** and their followers set up camp. It is one of the three great traditional blocks of saints, alongside the [Dandi Bada](/people/dandi-sanyasis) and [Khak Chowk](/people/khak-chowk), and like them it receives its land early in the Mela's allotment.",
    glance: {
      tradition: "Vaishnava: devotees of Vishnu in his forms as Rama and Krishna",
      whereAtMela: "The Acharya Bada block of camps; ask at any information point for its sector",
      whenPresent: "Through the Mela",
      recognise: "A vertical Vaishnava tilak (a U or Y shape, often with a red or yellow line in the middle), tulsi-bead necklaces, white or yellow cloth",
    },
    sections: [
      {
        id: "the-sampradayas",
        heading: "The Vaishnava sampradayas",
        blocks: [
          {
            type: "p",
            text: "A **sampradaya** is a lineage of teachers and disciples that hands down a way of understanding and worshipping God. Vaishnava tradition speaks of **four classical sampradayas**, each traced to a great teacher, plus the Ramanandi tradition, which is the largest in north India:",
          },
          {
            type: "table",
            caption: "The main Vaishnava sampradayas",
            head: ["Sampradaya", "Teacher", "Main devotion"],
            rows: [
              ["Sri", "Ramanujacharya", "Vishnu (Narayana) with Lakshmi"],
              ["Brahma (Madhva)", "Madhvacharya", "Vishnu as Krishna"],
              ["Rudra", "Vishnuswami, later Vallabhacharya", "Krishna"],
              ["Kumara (Sanakadi)", "Nimbarkacharya", "Radha and Krishna"],
              ["Ramanandi", "Swami Ramananda", "Sita and Rama, with Hanuman"],
            ],
          },
          {
            type: "p",
            text: "Their heads carry titles such as **Jagadguru Ramanujacharya**, **Jagadguru Ramanandacharya** or **Jagadguru Nimbarkacharya**, and each heads a seat (**peeth**) with its own temples and ashrams. Which acharyas camp in the Acharya Bada varies from year to year.",
          },
        ],
      },
      {
        id: "in-the-camps",
        heading: "What happens in the camps",
        blocks: [
          {
            type: "ul",
            items: [
              "**Katha**: recitations of the Ramayana, the Ramcharitmanas and the Bhagavata Purana, often over several days.",
              "**Kirtan and bhajan**: sung devotion, morning and evening.",
              "**Jayanti celebrations**: birth anniversaries of the founding teachers, such as Ramananda, are marked with gatherings of saints.",
              "**Bhandara**: free meals for saints, Kalpvasis and pilgrims.",
            ],
          },
          {
            type: "p",
            text: "Many Kalpvasi families are disciples of a Vaishnava acharya and spend their afternoons in his camp.",
          },
        ],
      },
      {
        id: "acharyas-and-akharas",
        heading: "Acharyas and the Vaishnava akharas",
        blocks: [
          {
            type: "p",
            text: "The acharyas are the teachers and spiritual heads of their traditions. The three **Vaishnava akharas** (Nirmohi, Digambar and Nirvani Ani) are the Ramanandi orders of renunciant **bairagis**, who camp mostly in [Khak Chowk](/people/khak-chowk). See [Nirmohi Ani Akhara](/discover/akharas/nirmohi-ani-akhara) and the [akharas overview](/discover/akharas).",
          },
        ],
      },
    ],
    etiquette: [
      "**The usual greeting** in Vaishnava camps is *Jai Shri Ram*, *Jai Siya Ram* or *Radhe Radhe*.",
      "**Take off your shoes** before entering a pandal or temple tent, and sit on the floor with the others.",
      "**Don't leave in the middle of a katha** in a way that disturbs others; sit near the back if you can't stay long.",
      "**Accept prasad with your right hand.**",
    ],
    faqs: [
      {
        q: "What is the difference between Acharya Bada and Khak Chowk?",
        a: "Both are Vaishnava. The Acharya Bada is the camp area of the heads (acharyas) of the Vaishnava sampradayas and their followers; Khak Chowk is the camp area of Vaishnava renunciants, bairagis and their khalsas, linked to the three Vaishnava akharas.",
      },
      {
        q: "What does 'Bada' mean?",
        a: "Bada (बाड़ा) means an enclosure or compound. At the Mela it names a block of camps that belong together.",
      },
    ],
    sources: [
      { label: "Magh Mela land allotment: Dandi Bada, Acharya Bada, Khak Chowk (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
      { label: "Vaishnavism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Vaishnavism" },
      { label: "Ramanandi Sampradaya (Wikipedia)", href: "https://en.wikipedia.org/wiki/Ramanandi_Sampradaya" },
    ],
    related: [
      { label: "Khak Chowk", href: "/people/khak-chowk", description: "The camps of Vaishnava bairagis and khalsas" },
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "The vow-keepers who fill the camps every afternoon" },
      { label: "Titles and terms", href: "/people/titles", description: "Jagadguru, Mahant, tilak and more" },
    ],
  },

  // ── Khak Chowk ────────────────────────────────────────────────────────────
  {
    slug: "khak-chowk",
    kind: "community",
    group: "sacred-orders",
    name: "Khak Chowk",
    nameHi: "खाक चौक",
    summary: "The camps of Vaishnava bairagi sadhus and their khalsas, linked to the three Vaishnava akharas.",
    lead: "**Khak Chowk** (खाक चौक) is the area of the Mela where **Vaishnava bairagi** sadhus camp: renunciants devoted to Sita and Rama, organised in groups called **khalsas** under their mahants, most of them linked to the three Vaishnava akharas. It is one of the three great traditional blocks of saints at the Magh Mela, with the [Dandi Bada](/people/dandi-sanyasis) and the [Acharya Bada](/people/acharya-bada), and it has its own management committee of saints.",
    glance: {
      alsoKnownAs: "Khak Chowk Vyavastha Samiti (its committee)",
      tradition: "Vaishnava, mainly Ramanandi bairagis",
      whereAtMela: "The Khak Chowk block of camps; ask at any information point for its sector",
      whenPresent: "Through the Mela",
      recognise: "White or saffron cloth, a tall Ramanandi tilak (white U with a red line in the middle), tulsi beads, matted hair in some, and a Hanuman flag over the camp",
    },
    sections: [
      {
        id: "bairagis-and-khalsas",
        heading: "Bairagis and khalsas",
        blocks: [
          {
            type: "p",
            text: "A **bairagi** (from vairagya, \"freedom from attachment\") is a Vaishnava renunciant. Most bairagis at the Mela belong to the **Ramanandi** tradition, the largest Vaishnava order of north India, which worships Sita and Rama and honours Hanuman as the ideal devotee.",
          },
          {
            type: "p",
            text: "Bairagis live and travel in **khalsas**: groups of sadhus under a mahant, often with their own temple or ashram. Each khalsa belongs to one of the three Vaishnava **Anis** (Nirmohi, Digambar and Nirvani), the Ramanandi armed divisions formed in the 18th century under **Swami Balanand** of Galta. Read more in the [akharas overview](/discover/akharas#three-traditions).",
          },
          {
            type: "p",
            text: "*Khak* means ash or dust, the sign of a renunciant who has given up everything. Swami Balanand himself is remembered with the title \"Khaksar\". Accounts of how the camp area got its name differ.",
          },
        ],
      },
      {
        id: "at-the-mela",
        heading: "Khak Chowk at the Magh Mela",
        blocks: [
          {
            type: "p",
            text: "Khak Chowk is home to many khalsas, mahants and mandaleshwars of the Vaishnava akharas, and its own committee of saints works with the Mela administration on land and arrangements. After the akharas, the administration allots land to the Dandi Bada, Acharya Bada and Khak Chowk before other organisations.",
          },
          {
            type: "p",
            text: "The camps hold continuous **Ram naam** chanting, Ramcharitmanas recitation, and bhandaras. Many sadhus keep a **dhuni** (sacred fire) burning through the winter.",
          },
        ],
      },
    ],
    etiquette: [
      "**The greeting is *Jai Siya Ram* or *Sitaram*.**",
      "**Never touch or step over a dhuni**, and don't throw anything into it.",
      "**Ask before photographing** sadhus, and accept a no.",
      "**Give donations at the khalsa's own counter**, not to people collecting on the paths.",
    ],
    faqs: [
      {
        q: "What is a khalsa in Khak Chowk?",
        a: "A group of Vaishnava sadhus who live and travel together under a mahant, usually with their own temple or ashram. It has nothing to do with the Sikh Khalsa, although the word is the same.",
      },
      {
        q: "Are there Naga sadhus in Khak Chowk?",
        a: "The Vaishnava akharas have Naga bairagis, but unlike the Shaiva Nagas they do not go unclothed in procession.",
      },
    ],
    sources: [
      { label: "Swami Balanand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Swami_Balanand" },
      { label: "Land allotment: akharas, then Dandi Bada, Acharya Bada, Khak Chowk (Swarajya)", href: "https://swarajyamag.com/uttar-pradesh/prayagraj-mahakumbh-up-government-completes-land-allotment-for-akharas-shifts-focus-to-conclave-in-delhi-and-mela-galleries" },
      { label: "Magh Mela land allotment: Dandi Bada, Acharya Bada, Khak Chowk (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
    ],
    related: [
      { label: "Acharya Bada", href: "/people/acharya-bada", description: "The camps of the Vaishnava acharyas" },
      { label: "Nirmohi Ani Akhara", href: "/discover/akharas/nirmohi-ani-akhara", description: "One of the three Vaishnava akharas" },
      { label: "Bade Hanuman Mandir", href: "/places/bade-hanuman-mandir", description: "The reclining Hanuman by the Sangam" },
    ],
  },

  // ── Naga sadhus ───────────────────────────────────────────────────────────
  {
    slug: "naga-sadhus",
    kind: "community",
    group: "sacred-orders",
    name: "Naga Sadhus",
    nameHi: "नागा साधु",
    summary: "Ash-covered ascetics of the akharas who renounce even clothing. A Kumbh spectacle, seen in smaller numbers at the Magh Mela.",
    lead: "**Naga sadhus** (नागा साधु) are ascetics of the akharas who have renounced home, family, possessions and, in the Shaiva akharas, even clothing. They cover their bodies in sacred ash, wear their hair in long matted locks and carry tridents or swords from the akharas' warrior past. They appear in their thousands at the **Kumbh**; at the yearly **Magh Mela** you will meet far fewer, mostly in the camps of their akharas.",
    glance: {
      alsoKnownAs: "Naga baba, Digambar (\"sky-clad\")",
      tradition: "Mostly the Shaiva akharas of the Dashnami order; the Vaishnava akharas have clothed Naga bairagis",
      whereAtMela: "Akhara camps; at the Magh Mela in much smaller numbers than at the Kumbh",
      whenPresent: "Varies; most come to Prayagraj for the Kumbh and Ardh Kumbh",
      recognise: "Ash-smeared bodies, long matted hair, rudraksha beads, a trident, sword or damaru, and a dhuni burning in front of them",
    },
    sections: [
      {
        id: "who-they-are",
        heading: "Who they are",
        blocks: [
          {
            type: "p",
            text: "The Nagas are the old fighting core of the Shaiva akharas. When pilgrim routes and temples were unsafe, they defended them, and by the 17th and 18th centuries armed Naga ascetics were a real military force. Today their weapons are sacred objects, carried in procession and worshipped.",
          },
          {
            type: "p",
            text: "**Juna Akhara** has the largest number of Nagas, followed by Niranjani and Mahanirvani. Between Melas most live in akhara ashrams, in the Himalaya or in forest hermitages. Women are initiated too: sanyasinis of Juna Akhara are the most visible.",
          },
        ],
      },
      {
        id: "initiation",
        heading: "How a Naga is made",
        blocks: [
          {
            type: "p",
            text: "The road is long: years of service to a guru as a brahmachari, a background check by the akhara's officers, rites that mark the death of the old life (commonly reported to include the aspirant's own pind daan), and finally **Naga diksha** under the akhara's flag. Naga initiation is given only at the **Kumbh** and Ardh Kumbh, not at the yearly Magh Mela. Read the full account on [the akharas page](/discover/akharas#naga-sadhus).",
          },
        ],
      },
      {
        id: "kumbh-and-magh",
        heading: "Kumbh or Magh Mela: what you will see",
        blocks: [
          {
            type: "table",
            caption: "Naga sadhus at the Kumbh and at the Magh Mela",
            head: ["", "Kumbh / Ardh Kumbh", "Magh Mela"],
            rows: [
              ["Numbers", "Thousands, in every Shaiva akhara", "Far fewer, mostly in akhara camps"],
              ["Amrit Snan procession to the Sangam", "Yes, in the Parishad's fixed order", "Not in the Kumbh form"],
              ["Naga initiation", "Yes", "No"],
              ["Dhuni in the camps, darshan", "Yes", "Yes, where Nagas are present"],
            ],
          },
        ],
      },
      {
        id: "myths-and-facts",
        heading: "Myths and facts",
        blocks: [
          {
            type: "ul",
            items: [
              "**\"All sadhus are Nagas.\"** No. Most sadhus at the Mela are clothed sanyasis, bairagis, Dandis and Udasins. Nagas are one group within the akharas.",
              "**\"Nagas are hostile to visitors.\"** Most welcome respectful visitors at their dhuni. What they dislike is being treated as a photo opportunity.",
              "**\"Anyone with ash and dreadlocks is a Naga.\"** Every Mela has people dressed as sadhus who ask for money. Real Nagas belong to an akhara and live in its camp.",
            ],
          },
        ],
      },
    ],
    etiquette: [
      "**Ask before you photograph or film**, and put the camera away if the answer is no. Never photograph in a way that would embarrass someone.",
      "**Never touch the dhuni, the trident or the akhara's flag**, and don't step over the fire.",
      "**Sit lower than the sadhu**, with your feet pointing away from the dhuni.",
      "**Don't pay for \"blessings\" on the road**; give only at the akhara's own camp.",
    ],
    faqs: [
      {
        q: "Will I see Naga sadhus at the Magh Mela?",
        a: "Some, mostly in the akhara camps. The great processions of Nagas to the Sangam are a Kumbh and Ardh Kumbh tradition.",
      },
      {
        q: "Why don't Naga sadhus wear clothes?",
        a: "Renouncing clothing is the final step in giving up attachment to the body and to worldly possessions. The ash they wear is itself a sign of that renunciation.",
      },
      {
        q: "Can women become Naga sadhus?",
        a: "Several akharas initiate women. They usually wear a single unstitched ochre cloth rather than going unclothed.",
      },
    ],
    sources: [
      { label: "Naga sadhu (Wikipedia)", href: "https://en.wikipedia.org/wiki/Naga_sadhu" },
      { label: "Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Akhara" },
    ],
    related: [
      { label: "The Akharas", href: "/discover/akharas", description: "History, the 13 orders, Naga initiation and the Amrit Snan" },
      { label: "Juna Akhara", href: "/discover/akharas/juna-akhara", description: "The akhara with the most Naga sadhus" },
      { label: "Mela Etiquette & Packing", href: "/guides/guidelines", description: "Customs to honour, crowd and river safety" },
    ],
  },

  // ── Kinnar Akhara ─────────────────────────────────────────────────────────
  {
    slug: "kinnar-akhara",
    kind: "community",
    group: "sacred-orders",
    name: "Kinnar Akhara",
    nameHi: "किन्नर अखाड़ा",
    summary: "A religious order founded by the transgender (kinnar) community, which takes part in the Mela's processions and baths with Juna Akhara.",
    lead: "The **Kinnar Akhara** (किन्नर अखाड़ा) is a Hindu religious order founded in **2015** by members of the **kinnar** (transgender, or hijra) community. It first set up its own camp at the **2016 Simhastha Kumbh in Ujjain**, and since the **2019 Kumbh at Prayagraj** it has taken part in the bathing processions together with **Juna Akhara**, the largest of the akharas. Its saints also camp and bathe at the Magh Mela: on Mauni Amavasya at the 2026 Mela, All India Radio reported that saints of the Kinnar Akhara bathed at the Sangam with those of other akharas.",
    glance: {
      alsoKnownAs: "Kinnar Akhada",
      tradition: "Shaiva and Devi worship; associated with Juna Akhara. Not one of the 13 akharas on the Akhil Bharatiya Akhara Parishad's list",
      whereAtMela: "Its own camp; the location changes each year, so ask at an information point",
      whenPresent: "Varies by year; most visible at the Kumbh and on the main snan days",
      recognise: "Saints in saffron or bright robes and rudraksha, a large camp where blessings are given, and the akhara's own flag",
    },
    sections: [
      {
        id: "who-are-kinnars",
        heading: "Who the kinnars are",
        blocks: [
          {
            type: "p",
            text: "**Kinnar** is the respectful Hindi word for India's transgender and hijra communities. The word is old: in Sanskrit literature the kinnaras are celestial musicians, and Tulsidas, in the very verse that describes the Magh Mela, lists **kinnars** among the beings who come to bathe at the Triveni (see [Tulsidas](/people/tulsidas)).",
          },
          {
            type: "p",
            text: "Kinnar communities have lived in India for centuries, organised in households under a **guru**, with their own customs. They are traditionally invited to bless newborns and newly married couples, and many worship **Bahuchara Mata**, the goddess regarded as their patron, as well as Shiva in his half-male, half-female form, **Ardhanarishvara**.",
          },
          {
            type: "p",
            text: "In 2014 the Supreme Court of India recognised transgender people as a **third gender** with equal rights under the Constitution (the NALSA judgment), and in 2018 it struck down the part of Section 377 that criminalised same-sex relations. The Kinnar Akhara grew out of the same movement for dignity and acceptance.",
          },
        ],
      },
      {
        id: "history",
        heading: "History of the akhara",
        blocks: [
          {
            type: "ol",
            items: [
              "**2015**: founded by a group of kinnar spiritual leaders and activists. Its head carries the title **Acharya Mahamandaleshwar**, as in the older akharas. (Some sources give 2018, the year it became widely known, and accounts of who founded it have been disputed.)",
              "**2016, Ujjain**: it appears at the Simhastha Kumbh with a camp of its own, the first time the transgender community took part in a Kumbh as an organised order. The Akhara Parishad opposed its recognition.",
              "**2019, Prayagraj**: it reaches an understanding with **Juna Akhara** and takes part in the Kumbh bathing processions alongside it. Its camp at the Kumbh became one of the most visited, with art, music, dance and theatre as well as worship.",
              "**Since then**: it camps at the Kumbh and the Magh Mela, and its saints bathe at the Sangam on the main days.",
            ],
          },
          {
            type: "callout",
            tone: "info",
            text: "The Akhil Bharatiya Akhara Parishad's list remains **13 akharas**, and the Kinnar Akhara is not on it; it takes part through its association with Juna Akhara. Some writers call it a fourteenth akhara. We describe the order and don't name its present office-bearers, whose posts have at times been disputed. See [The Akharas](/discover/akharas#how-many).",
          },
        ],
      },
      {
        id: "at-the-mela",
        heading: "At the Mela",
        blocks: [
          {
            type: "p",
            text: "Many pilgrims visit the Kinnar Akhara's camp for **ashirvad** (blessings), which carry special meaning in popular belief: a kinnar's blessing is thought to be especially powerful. The camp also holds puja, satsang and bhandara, and at the Kumbh it has hosted exhibitions and performances by transgender artists.",
          },
          {
            type: "p",
            text: "For many kinnars, a place in the Mela's sacred processions means public acceptance after generations on the margins. For visitors, the camp is a chance to meet a community that is often seen only at a distance.",
          },
        ],
      },
    ],
    etiquette: [
      "**Address members as you would any saint**: Maharaj ji, Mata ji or Guru ji, or as they introduce themselves.",
      "**Don't treat the camp as a spectacle.** Ask before you photograph or film, and accept a no.",
      "**Avoid slurs and questions about anyone's body.** Use the word *kinnar* or *transgender*.",
      "**Offer dakshina at the camp's counter** if you wish, not to people collecting on the paths.",
    ],
    faqs: [
      {
        q: "Is the Kinnar Akhara one of the 13 akharas?",
        a: "No. The Akhil Bharatiya Akhara Parishad recognises 13 akharas. The Kinnar Akhara takes part in the Kumbh processions together with Juna Akhara, and some writers call it a fourteenth akhara.",
      },
      {
        q: "When was the Kinnar Akhara founded?",
        a: "In 2015, by members of the transgender community. It first camped at the 2016 Ujjain Kumbh and joined the bathing processions with Juna Akhara at the 2019 Kumbh in Prayagraj. Some sources give 2018.",
      },
      {
        q: "Does the Kinnar Akhara come to the Magh Mela?",
        a: "Yes. Its saints camp and bathe at the Sangam on the main days; All India Radio reported them bathing on Mauni Amavasya in 2026.",
      },
    ],
    sources: [
      { label: "Kinnar Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Kinnar_Akhara" },
      { label: "Mauni Amavasya 2026: Kinnar Akhara at the Sangam (All India Radio News)", href: "https://www.newsonair.gov.in/devotees-take-holy-dip-in-the-rivers-on-mauni-amavasya-in-prayagraj/" },
      { label: "Transgender spiritual order finds acceptance at the Kumbh (National Geographic)", href: "https://www.nationalgeographic.com/culture/article/transgender-spiritual-order-acceptance-kumbh-mela" },
      { label: "India's Kumbh Mela features first transgender congregation (CBC News)", href: "https://www.cbc.ca/news/world/transgender-people-participate-in-kumbh-mela-1.5028423" },
    ],
    related: [
      { label: "Juna Akhara", href: "/discover/akharas/juna-akhara", description: "The akhara the Kinnar Akhara bathes with" },
      { label: "Naga Sadhus", href: "/people/naga-sadhus", description: "Ascetics of the akharas" },
      { label: "Mauni Amavasya", href: "/snan-dates/mauni-amavasya", description: "The greatest bathing day of the Mela" },
    ],
  },

  // ── Women ascetics ────────────────────────────────────────────────────────
  {
    slug: "women-ascetics",
    kind: "community",
    group: "sacred-orders",
    name: "Women Ascetics",
    nameHi: "साध्वी और संन्यासिनी",
    summary: "Sadhvis and sanyasinis who have renounced the world, including the women's wing of Juna Akhara and women Mahamandaleshwars.",
    lead: "**Women ascetics**, called **sadhvi** (साध्वी) or **sanyasini** (संन्यासिनी), have walked the path of renunciation in India for centuries, though they have often been less visible than men. At the Mela today they camp, teach, lead satsang and bathe at the Sangam like any saint. Several akharas initiate women, some have installed women as **Mahamandaleshwars**, and **Juna Akhara** has a women's wing of its own, long known as the **Mai Bada**.",
    glance: {
      alsoKnownAs: "Sadhvi, Sanyasini, Mata ji, Avadhutani (a woman Naga ascetic)",
      tradition: "All traditions: Shaiva akharas (Juna most visibly), Vaishnava orders, ashrams and independent teachers",
      whereAtMela: "Women's camps beside their akharas, and their own ashram camps across the sectors",
      whenPresent: "Through the Mela",
      recognise: "Saffron or white cloth, often a single unstitched garment; rudraksha or tulsi beads; some with matted hair or a shaven head",
    },
    sections: [
      {
        id: "paths",
        heading: "Paths for women",
        blocks: [
          {
            type: "ul",
            items: [
              "**Sanyasinis of the akharas**: women initiated into an akhara, from novice to senior saint. A woman initiated as a Naga is often called an **avadhutani**; she usually wears a single unstitched ochre cloth rather than going unclothed.",
              "**Women Mahamandaleshwars**: senior women saints installed by an akhara as teachers, with disciples and ashrams of their own.",
              "**Sadhvis of ashrams and sampradayas**: women renunciants in Vaishnava and other traditions, many of them teachers and kathavachaks.",
              "**Widows and elderly women** who spend the Mela month in austerity are usually [Kalpvasis](/people/kalpvasis), not ascetics.",
            ],
          },
        ],
      },
      {
        id: "mai-bada",
        heading: "Juna Akhara's women's wing",
        blocks: [
          {
            type: "p",
            text: "In [Juna Akhara](/discover/akharas/juna-akhara), women ascetics were long grouped in the **Mai Bada** (\"mothers' enclosure\"), whose camp stands beside Juna's at the Kumbh. At the **2013 Kumbh in Prayagraj**, after the women asked for an identity of their own, Juna gave the Mai Bada the form of a Dashnami sanyasini akhara with its own officers; it is now known as the **Sanyasini Shri Panch Dashnam Juna Akhara**.",
          },
          {
            type: "p",
            text: "The number of women taking initiation has grown. At the **2025 Maha Kumbh**, more than 7,000 women were reported to have taken guru diksha across the major akharas, and Juna's women's wing reported **246** women initiated as Naga sanyasinis (210 at the 2019 Kumbh).",
          },
        ],
      },
      {
        id: "debates",
        heading: "Old rules and new voices",
        blocks: [
          {
            type: "p",
            text: "Women's place in the monastic orders is still debated. Some women saints have called for separate women's akharas and titles of their own, and some male saints have objected that this breaks tradition. Practice differs from order to order: ask in the camp rather than assume.",
          },
        ],
      },
    ],
    etiquette: [
      "**Address a woman ascetic as Mata ji or Sadhvi ji.**",
      "**Men should keep a respectful distance** and not touch a sanyasini; bow with folded hands.",
      "**Ask before you photograph**, and never photograph women bathing.",
    ],
    faqs: [
      {
        q: "Can women become Naga sadhus?",
        a: "Yes. Several akharas give Naga initiation to women, who are often called avadhutani. At the 2025 Maha Kumbh, Juna Akhara's women's wing reported 246 women initiated as Naga sanyasinis.",
      },
      {
        q: "What is the Mai Bada?",
        a: "The women's wing of Juna Akhara, whose camp stands beside Juna's at the Kumbh. Since 2013 it has had the form of a sanyasini akhara of its own.",
      },
    ],
    sources: [
      { label: "More than 7,000 women take sanyas initiation at the Maha Kumbh (Deccan Herald)", href: "https://www.deccanherald.com/india/uttar-pradesh/more-than-7000-women-have-taken-sanyas-initiation-during-maha-kumbh-3397573" },
      { label: "Women saints form their own grouping (Deccan Herald)", href: "https://www.deccanherald.com/content/385863/women-saints-form-their-own.html" },
    ],
    related: [
      { label: "Juna Akhara", href: "/discover/akharas/juna-akhara", description: "The akhara with the largest women's wing" },
      { label: "Naga Sadhus", href: "/people/naga-sadhus", description: "Who they are and how they are initiated" },
      { label: "Titles and terms", href: "/people/titles", description: "Sadhvi, Mahamandaleshwar and more" },
    ],
  },

  // ── Udasins ───────────────────────────────────────────────────────────────
  {
    slug: "udasins",
    kind: "community",
    group: "sacred-orders",
    name: "Udasin Sadhus",
    nameHi: "उदासीन साधु",
    summary: "Ascetics of the order traced to Sri Chand, Guru Nanak's son, whose great akhara has its main seat in Prayagraj.",
    lead: "**Udasin** (उदासीन) sadhus belong to an ascetic order traced to **Sri Chand** (1494–1629, by tradition), the elder son of **Guru Nanak**. The word means \"detached\", \"indifferent to the world\". Udasins stand between the Sikh and wider Hindu traditions: they honour the **Guru Granth Sahib** together with Hindu scriptures and deities. Prayagraj is their home ground: the **Bada Udasin Akhara** has its central seat in Kydganj, near the Mela.",
    glance: {
      alsoKnownAs: "Udasi",
      tradition: "Udasin order of Sri Chand: Bada Udasin and Naya Udasin akharas",
      whereAtMela: "Udasin camps in the Mela area; the Bada Udasin Akhara's seat is in Kydganj, Prayagraj",
      whenPresent: "Through the Mela; in full strength at the Kumbh",
      recognise: "Ochre or saffron cloth, ash, matted hair in some, and the image of Sri Chand (Chandra Dev) in the camp",
    },
    sections: [
      {
        id: "sri-chand",
        heading: "Sri Chand and the Udasins",
        blocks: [
          {
            type: "p",
            text: "Sri Chand chose the life of an ascetic rather than succeeding his father as Guru. His followers, the Udasins, travelled widely and set up centres across north India and beyond, including at **Prayag** and Haridwar. Udasins revere Sri Chand as **Chandra Dev** or **Shri Chandracharya**, and worship him in a way close to Shaiva practice.",
          },
          {
            type: "p",
            text: "For long periods Udasin mahants also looked after Sikh shrines, until the Gurdwara reform movement of the 1920s. Today they are counted among the Hindu ascetic orders, with two of the 13 recognised akharas.",
          },
        ],
      },
      {
        id: "akharas",
        heading: "The two Udasin akharas",
        blocks: [
          {
            type: "ul",
            items: [
              "**[Bada Udasin Akhara](/discover/akharas/bada-udasin-akhara)**: the older of the two, governed by a council of five (Shree Panch). Its central seat is in **Kydganj, Prayagraj**. Its founding is given as 1779 by some sources and 1825 by the akhara itself.",
              "**[Naya Udasin Akhara](/discover/akharas/naya-udasin-akhara)**: formed in 1846 as a breakaway from the Bada Udasin.",
            ],
          },
          {
            type: "p",
            text: "At the Kumbh the Udasin akharas bathe in the last group, before the [Nirmal Akhara](/discover/akharas/nirmal-akhara).",
          },
        ],
      },
    ],
    etiquette: [
      "**Cover your head** in a camp where the Guru Granth Sahib is kept, and take off your shoes.",
      "**Don't touch the dhuni** or sit with your feet towards it.",
      "**Ask before photographing.**",
    ],
    faqs: [
      {
        q: "Are Udasins Sikh or Hindu?",
        a: "Both traditions meet in them. They follow Sri Chand, son of Guru Nanak, honour the Guru Granth Sahib, and also worship Hindu deities. They are counted among the Hindu ascetic orders.",
      },
      {
        q: "Where is the Bada Udasin Akhara in Prayagraj?",
        a: "Its central seat is in Kydganj (Krishna Nagar), Prayagraj, not far from the Mela area.",
      },
    ],
    sources: [
      { label: "Sri Chand (Wikipedia)", href: "https://en.wikipedia.org/wiki/Sri_Chand" },
      { label: "Udasin Panchayati Bada Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Udasin_Panchayati_Bada_Akhara" },
      { label: "Udasi (Wikipedia)", href: "https://en.wikipedia.org/wiki/Udasi" },
    ],
    related: [
      { label: "Bada Udasin Akhara", href: "/discover/akharas/bada-udasin-akhara", description: "The akhara seated in Prayagraj" },
      { label: "The Akharas", href: "/discover/akharas", description: "The 13 orders of ascetics" },
      { label: "Titles and terms", href: "/people/titles", description: "Udasin, Bairagi, Sanyasi and more" },
    ],
  },

  // ── Kathavachaks ──────────────────────────────────────────────────────────
  {
    slug: "kathavachaks",
    kind: "role",
    group: "sacred-orders",
    name: "Kathavachaks",
    nameHi: "कथावाचक",
    summary: "Storytellers who recite and explain the Ramayana, the Bhagavata and other scriptures in the Mela's pandals, often for days at a stretch.",
    lead: "A **kathavachak** (कथावाचक) is a storyteller of sacred texts: a teacher who recites the **Ramcharitmanas**, the **Bhagavata Purana**, the **Shiv Puran** or the **Devi Bhagavata** and explains them in everyday language, with song, humour and parables. At the Magh Mela, katha is what fills the afternoons: in hundreds of pandals, Kalpvasis and pilgrims sit on straw and rugs to listen, often to a single story told over seven or nine days.",
    glance: {
      alsoKnownAs: "Vyas, Katha vyas, Pravachankar, Maharaj ji",
      tradition: "Every tradition; many belong to a Vaishnava sampradaya or a saint's lineage. Some are ascetics, many are householders",
      whereAtMela: "Pandals in the saints' camps, the Acharya Bada, Khak Chowk and organisations' camps; times are posted at the camp gates",
      whenPresent: "Through the Mela, mostly from late morning to evening",
      recognise: "A raised seat (vyas peeth) with the text on a stand, a microphone, musicians beside, and an audience on the ground",
    },
    sections: [
      {
        id: "kinds-of-katha",
        heading: "Kinds of katha",
        blocks: [
          {
            type: "table",
            caption: "Common kathas at the Mela",
            head: ["Katha", "Text", "Usual length"],
            rows: [
              ["**Ram katha**", "Tulsidas's Ramcharitmanas", "Often nine days"],
              ["**Bhagavat katha (Bhagavat saptah)**", "The Bhagavata Purana, the life of Krishna", "Seven days"],
              ["**Shiv katha**", "The Shiv Puran", "Several days"],
              ["**Devi katha**", "The Devi Bhagavata", "Nine days, often around Navratri"],
              ["**Pravachan**", "A discourse on scripture or philosophy (Gita, Upanishads)", "An hour or two"],
            ],
          },
          {
            type: "p",
            text: "A katha opens with the installation of the text and closes with a **purnahuti** (final offering) and often a bhandara. Kirtan and bhajan are woven through it. The tradition goes back to the reciters of the epics and Puranas, and in north India it was shaped above all by the [Ramcharitmanas of Tulsidas](/people/tulsidas).",
          },
        ],
      },
      {
        id: "attending",
        heading: "Attending a katha",
        blocks: [
          {
            type: "checklist",
            items: [
              "Katha is free and open to all; just walk in.",
              "Take off your shoes at the pandal's entrance.",
              "Sit on the ground with the others; men and women often sit on separate sides.",
              "Switch your phone to silent.",
              "Come and go quietly from the back.",
              "Offerings are voluntary; give only at the organisers' counter.",
            ],
          },
        ],
      },
    ],
    etiquette: [
      "**Don't sit with your feet towards the vyas peeth** or the text.",
      "**Don't film the katha** without asking the organisers; many stream it themselves.",
      "**Don't talk during the recitation.**",
    ],
    faqs: [
      {
        q: "What is a katha at the Magh Mela?",
        a: "A recitation and explanation of a sacred text, such as the Ramcharitmanas or the Bhagavata, usually spread over several days in a pandal. It is free and open to all.",
      },
      {
        q: "How do I find a katha at the Mela?",
        a: "Walk through the saints' camps; programmes are posted on banners at the gates. Ask at any camp for the day's timings.",
      },
    ],
    sources: [
      { label: "Katha (storytelling) (Wikipedia)", href: "https://en.wikipedia.org/wiki/Katha_(storytelling_format)" },
      { label: "Bhagavata Purana (Wikipedia)", href: "https://en.wikipedia.org/wiki/Bhagavata_Purana" },
    ],
    related: [
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "Who fill the pandals every afternoon" },
      { label: "Goswami Tulsidas", href: "/people/tulsidas", description: "The poet of the Ramcharitmanas" },
      { label: "Acharya Bada", href: "/people/acharya-bada", description: "The camps of the Vaishnava acharyas" },
    ],
  },

  // ── Shankaracharyas ───────────────────────────────────────────────────────
  {
    slug: "shankaracharyas",
    kind: "role",
    group: "sacred-orders",
    name: "Shankaracharyas",
    nameHi: "शंकराचार्य",
    summary: "Heads of the maths founded, by tradition, by Adi Shankaracharya: among the most senior figures of Hindu monastic life.",
    lead: "A **Shankaracharya** (शंकराचार्य) is the head of one of the **maths** (monasteries) that tradition traces to the philosopher **Adi Shankaracharya**. The title means \"teacher in the line of Shankara\", and its holders are styled **Jagadguru** (teacher of the world). Shankaracharyas come to the Magh Mela, set up camps, give discourses and bathe at the Sangam on the main days, and their camps draw large crowds of devotees and Kalpvasis.",
    glance: {
      alsoKnownAs: "Jagadguru Shankaracharya, Peethadhishwar",
      tradition: "Advaita Vedanta, Dashnami order",
      whereAtMela: "Their own camps, near the saints' blocks; locations change each year",
      whenPresent: "For part of the Mela, often around the main bathing days",
      recognise: "Saffron robes, a danda (Shankaracharyas are Dandi sanyasis), often seated on a raised throne (simhasan) in a large pandal",
    },
    sections: [
      {
        id: "the-maths",
        heading: "The four maths",
        blocks: [
          {
            type: "p",
            text: "Tradition holds that Adi Shankaracharya (usually dated to the 8th century CE) founded four maths at the four corners of India and placed a disciple at the head of each. Historians note that there is little evidence of these maths before the 14th century, but the tradition is central to Hindu monastic life:",
          },
          {
            type: "table",
            caption: "The four maths of the Shankaracharya tradition",
            head: ["Math", "Place", "First head (tradition)"],
            rows: [
              ["Sringeri Sharada Peetham", "Sringeri, Karnataka (south)", "Sureshvara"],
              ["Govardhan Math", "Puri, Odisha (east)", "Padmapada"],
              ["Dwarka Sharada Peetham", "Dwarka, Gujarat (west)", "Hastamalaka"],
              ["Jyotirmath", "Joshimath, Uttarakhand (north)", "Totaka"],
            ],
          },
          {
            type: "p",
            text: "The **Kanchi Kamakoti Peetham** in Tamil Nadu also traces itself to Adi Shankaracharya and its head is styled Shankaracharya, though the four maths above do not accept its claim to equal standing. Some accounts place Prayag within the region of Puri's Govardhan Math.",
          },
        ],
      },
      {
        id: "role",
        heading: "What a Shankaracharya does",
        blocks: [
          {
            type: "ul",
            items: [
              "**Teaches** Advaita Vedanta and gives discourses on scripture.",
              "**Gives initiation** into sanyas and guides the Dashnami sanyasis of his region.",
              "**Speaks on questions of dharma**, sometimes on matters of public debate.",
              "**Keeps the worship** of his math's deity and its lineage of teachers.",
            ],
          },
          {
            type: "p",
            text: "A Shankaracharya is chosen from among [Dandi sanyasis](/people/dandi-sanyasis), usually named by his predecessor.",
          },
        ],
      },
      {
        id: "why-no-names",
        heading: "Why we don't list today's Shankaracharyas",
        blocks: [
          {
            type: "callout",
            tone: "info",
            text: "Succession to some seats has been contested, including in the courts, and different groups recognise different holders. As an independent guide we describe the institution and leave it to each math to say who holds its seat.",
          },
        ],
      },
    ],
    etiquette: [
      "**Follow the camp's arrangements for darshan**; queues and seating are set by the organisers.",
      "**Don't try to touch the Shankaracharya** or his danda. Bow from where you are.",
      "**Photography is often not allowed** during discourses; ask a volunteer.",
    ],
    faqs: [
      {
        q: "How many Shankaracharyas are there?",
        a: "Tradition speaks of four maths founded by Adi Shankaracharya: Sringeri, Puri, Dwarka and Jyotirmath. The Kanchi Kamakoti Peetham's head is also styled Shankaracharya. Several other seats use the title too.",
      },
      {
        q: "Do Shankaracharyas come to the Magh Mela?",
        a: "Yes, Shankaracharyas have long camped at the Magh Mela and bathed at the Sangam on the main days. Who comes, and when, changes from year to year.",
      },
    ],
    sources: [
      { label: "Jyotir Math (Wikipedia)", href: "https://en.wikipedia.org/wiki/Jyotir_Math" },
      { label: "Govardhan Math (Wikipedia)", href: "https://en.wikipedia.org/wiki/Govardhan_Math" },
      { label: "Adi Shankara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Adi_Shankara" },
    ],
    related: [
      { label: "Dandi Sanyasis", href: "/people/dandi-sanyasis", description: "The staff-bearing sanyasis from whom Shankaracharyas are chosen" },
      { label: "The Akharas", href: "/discover/akharas", description: "The Dashnami order and its akharas" },
      { label: "Mauni Amavasya", href: "/snan-dates/mauni-amavasya", description: "The greatest bathing day of the Mela" },
    ],
  },
];
