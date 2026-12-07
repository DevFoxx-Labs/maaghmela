/**
 * "Explore by interest" pages (/interests/<slug>): themed reading paths through the site,
 * each with its own substantial text so it is a page in its own right, not a list of links.
 *
 * Two interests on the home page and the Discover menu point at existing pages instead of a
 * duplicate here (one page per topic, for readers and for search): "People & Communities" →
 * /people and "The Mela City" → /discover/mela-city. See `interestHref` in home.ts.
 *
 * Tradition is described in general terms and says where practice varies. No calendar
 * dates, fares or phone numbers are typed in.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide, Source } from "./types.ts";

const year = melaEdition.year;

export const INTERESTS_BASE = "/interests";
export const interestPath = (slug: string) => `${INTERESTS_BASE}/${slug}`;

const trail = [{ label: sections.discover.label, href: sections.discover.href }];

const maghMelaWiki: Source = { label: "Magh Mela (Wikipedia)", href: "https://en.wikipedia.org/wiki/Magh_Mela" };
const sangamWiki: Source = { label: "Triveni Sangam (Wikipedia)", href: "https://en.wikipedia.org/wiki/Triveni_Sangam" };

// ── Spiritual journeys ──────────────────────────────────────────────────────
const spiritualJourneys: Guide = {
  path: interestPath("spiritual-journeys"),
  trail,
  eyebrow: "Explore by interest",
  title: "Spiritual Journeys at the Magh Mela",
  metaTitle: `Magh Mela ${year} Pilgrimage: Spiritual Journeys at Prayag`,
  description:
    "The spiritual journeys of the Magh Mela: why pilgrims come to Prayag in Magh, the day pilgrimage, Kalpvas, satsang with saints, silence on Mauni Amavasya and the parikrama.",
  lead: "For many who come, the Magh Mela is the journey of a lifetime: to bathe at **Prayag, the king of tirthas**, in the holy month of **Magh**. Some come for a single day's dip, some for a whole month of **Kalpvas**, some to sit with a guru or keep a day of **silence**. This page explains the main kinds of spiritual journey at the Mela and links to the guides for each.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [maghMelaWiki, ...officialSources] },
  sections: [
    {
      id: "why-prayag-in-magh",
      heading: "Why Prayag, and why Magh?",
      blocks: [
        {
          type: "p",
          text: "Prayag is called **Tirtharaj**, the king of pilgrimage places, because three sacred rivers meet here: the Ganga, the Yamuna and the unseen Saraswati. The Puranas praise bathing at Prayag in the month of Magh above all other times, and the poet [Tulsidas](/people/tulsidas) wrote in the Ramcharitmanas that when the sun enters Capricorn in Magh, everyone comes to the king of tirthas. That is why the Mela is held every year, in the cold weeks of January and February.",
        },
      ],
    },
    {
      id: "the-day-pilgrimage",
      heading: "The day pilgrimage",
      blocks: [
        {
          type: "p",
          text: "Most of the Mela's visitors are [yatris](/people/pilgrims-and-yatris) who come for a day or two, often in family or village groups, to bathe on one of the great [snan days](/snan-dates). A typical pilgrimage is simple: arrive in the night or before dawn, bathe at the Sangam, offer water to the sun, give something in charity, visit [Bade Hanuman Mandir](/places/bade-hanuman-mandir), and carry home Ganga jal for the family shrine.",
        },
      ],
    },
    {
      id: "kalpvas",
      heading: "Kalpvas: a month by the river",
      blocks: [
        {
          type: "p",
          text: "The deepest journey of the Magh Mela is **Kalpvas**: a vow to live by the Sangam for the month of Magh, bathing daily, eating one simple meal, sleeping on the ground and spending the days in prayer and listening to scripture. [Kalpvasis](/people/kalpvasis) are mostly householders, often older couples, and many keep the vow for twelve years. Read [The Kalpvas Vow](/discover/kalpvas).",
        },
      ],
    },
    {
      id: "satsang",
      heading: "Satsang: time with saints",
      blocks: [
        {
          type: "p",
          text: "Satsang means \"the company of the true\": sitting with saints and teachers to listen, ask and pray. Through the Mela, the camps of the [akharas](/discover/akharas), [Shankaracharyas](/people/shankaracharyas), [Dandi sanyasis](/people/dandi-sanyasis) and Vaishnava acharyas hold daily discourses, and [kathavachaks](/people/kathavachaks) tell the Ramayana and Bhagavata over many days. For many pilgrims this, and not only the bath, is the reason to come.",
        },
      ],
    },
    {
      id: "silence-and-austerity",
      heading: "Silence, fasting and austerity",
      blocks: [
        {
          type: "p",
          text: "On [Mauni Amavasya](/snan-dates/mauni-amavasya), the new moon of Magh, many pilgrims keep **mauna** (silence) until after their bath; the day is usually the biggest of the Mela. Others keep fasts on the full-moon and other sacred days, or vows of their own: to bathe before dawn every day, to read a text through, or to give daily in charity.",
        },
      ],
    },
    {
      id: "parikrama-and-temples",
      heading: "Parikrama and the temples of Prayag",
      blocks: [
        {
          type: "p",
          text: "Tradition describes a **Panchkoshi parikrama** of Prayag, a circuit of its sacred sites, and many pilgrims make a shorter round of the temples near the Sangam: [Bade Hanuman](/places/bade-hanuman-mandir), the [Akshayvat and Patalpuri](/places/akshayvat-patalpuri), [Alopi Devi](/places/alopi-devi-mandir), [Nagvasuki](/places/nagvasuki-mandir) and [Mankameshwar](/places/mankameshwar-mandir). See [Sacred Geography](/interests/sacred-geography).",
        },
      ],
    },
    {
      id: "for-first-time-pilgrims",
      heading: "For first-time pilgrims",
      blocks: [
        {
          type: "checklist",
          items: [
            "Choose your day: a great snan day for the experience, an ordinary day for calm",
            "Book your stay early and check who you pay",
            "Bring warm layers and a full change of clothes for after the dip",
            "Agree a meeting point with your group before you enter the crowd",
            "Keep the emergency numbers on paper as well as on your phone",
            "Go with an open heart, and with respect for others' faith",
          ],
        },
        {
          type: "p",
          text: "Plan with the [Pilgrim’s Handbook](/guides), [Camps & Stays](/guides/stay) and the [Safety Desk](/help).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Why is bathing at Prayag in Magh considered so sacred?",
      a: "Because Prayag is the meeting place of the Ganga, Yamuna and Saraswati, the king of tirthas, and the Puranas and the Ramcharitmanas praise bathing there in the month of Magh above other times.",
    },
    {
      q: "Do I need a guru or a priest to take the holy dip?",
      a: "No. Anyone may bathe at the Sangam. Many families have their rites performed by their teerth purohit (Prayagwal), but it is not required for the dip itself.",
    },
    {
      q: "What is the difference between a yatri and a Kalpvasi?",
      a: "A yatri visits for a day or a few days to bathe; a Kalpvasi keeps a vow to live by the Sangam for the whole month of Magh.",
    },
  ],
  related: [
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam" },
    { label: "Rituals & Practices", href: interestPath("rituals-practices"), description: "What each rite means and how it is done" },
    { label: sections.snan.label, href: sections.snan.href, description: "The six great bathing days" },
    { label: sections.people.label, href: sections.people.href, description: "Saints, Kalpvasis, priests and boatmen" },
  ],
};

// ── Rituals & practices ─────────────────────────────────────────────────────
const ritualsPractices: Guide = {
  path: interestPath("rituals-practices"),
  trail,
  eyebrow: "Explore by interest",
  title: "Rituals & Practices of the Magh Mela",
  metaTitle: `Magh Mela Rituals Explained: Snan, Daan, Mundan, Deep Daan`,
  description:
    "The rituals of the Magh Mela explained: the holy dip and arghya, sankalp, daan, mundan and rites for ancestors, veni daan, deep daan, Kalpvas vows, katha and aarti.",
  lead: "The rituals of the Magh Mela are old and simple at heart: **bathe** at the meeting of the rivers, **offer** water to the sun, **give** in charity, **remember the ancestors**, and **listen** to sacred stories. Around these grow many family and regional customs. This page explains what each main rite is, why it is done and how pilgrims do it. Practice varies by family, region and sampradaya; your purohit or elders are the best guide to your own tradition.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [maghMelaWiki, sangamWiki, ...officialSources] },
  sections: [
    {
      id: "snan",
      heading: "Snan: the holy dip",
      blocks: [
        {
          type: "p",
          text: "The **snan** at the Sangam is the central rite. Pilgrims usually make a **sankalp** (a spoken resolve naming the place, time and purpose), take three or more dips, and then offer **arghya**: water poured from cupped hands or a lota towards the rising sun. Bathing before sunrise is held to be best, and the six great [snan parva](/snan-dates) days the most auspicious of all.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Bathe close to the bank inside the barricades, and never use soap or shampoo in the river. See [safe bathing](/help#safe-bathing).",
        },
      ],
    },
    {
      id: "daan",
      heading: "Daan: giving",
      blocks: [
        {
          type: "p",
          text: "Giving is part of every bath. Pilgrims give food, clothes, blankets, money or grain to priests, ascetics and the poor. Particular gifts belong to particular days: on [Makar Sankranti](/snan-dates/makar-sankranti), **til** (sesame), **gur** (jaggery) and **khichdi**. Many families also sponsor a **bhandara** (free meal) in a camp.",
        },
      ],
    },
    {
      id: "rites-for-ancestors",
      heading: "Rites for the ancestors and mundan",
      blocks: [
        {
          type: "p",
          text: "Prayag is one of the great places for **shraddha** and **pind daan**, rites offered for the peace of departed ancestors, performed with a [Prayagwal](/people/prayagwals). Before such rites many men have their heads shaved (**mundan**) by the [barbers of the ghats](/people/ghat-barbers). Mundan is also done here as a child's first haircut and in fulfilment of vows.",
        },
      ],
    },
    {
      id: "veni-daan",
      heading: "Veni daan",
      blocks: [
        {
          type: "p",
          text: "A custom associated with Prayag is **veni daan**, in which a married woman offers a small lock of her braided hair (veni) at the Triveni, often with her husband, as a prayer for a long married life. Families who keep it usually do so with their purohit's guidance.",
        },
      ],
    },
    {
      id: "deep-daan-and-aarti",
      heading: "Deep daan and aarti",
      blocks: [
        {
          type: "p",
          text: "In the evening, pilgrims set small leaf-cup lamps afloat on the river (**deep daan**, the gift of light) and gather for **aarti**, when lamps are waved before the river and the deities with bells and songs. Both are open to everyone. See [Living Rituals](/experiences) for when and where.",
        },
      ],
    },
    {
      id: "kalpvas-rites",
      heading: "The rites of Kalpvas",
      blocks: [
        {
          type: "p",
          text: "[Kalpvasis](/people/kalpvasis) begin their month with a sankalp on Paush Purnima, often taken with their Prayagwal, who ties a sacred thread. Many sow **barley (jau)** and keep a **tulsi** plant at the tent door, tending them through the month. They bathe daily, eat one sattvik meal, and close the vow on Maghi Purnima with worship, charity and a farewell to their purohit. See [The Kalpvas Vow](/discover/kalpvas).",
        },
      ],
    },
    {
      id: "katha-and-japa",
      heading: "Katha, japa and kirtan",
      blocks: [
        {
          type: "p",
          text: "Listening is a ritual too. Pilgrims sit through **katha** (the recitation and explanation of sacred texts by [kathavachaks](/people/kathavachaks)), keep **japa** (repetition of a divine name on prayer beads), and sing **bhajan** and **kirtan** in the camps. The Ramcharitmanas, which itself describes the gathering of sages at Prayag in Magh, is recited in camps across the Mela.",
        },
      ],
    },
    {
      id: "taking-part",
      heading: "Taking part respectfully",
      blocks: [
        {
          type: "ul",
          items: [
            "You don't need anyone's permission to bathe or to watch the aarti. For rites such as pind daan, go to a Prayagwal or a priest you trust.",
            "Agree any dakshina (offering to the priest) before the rite, so there is no misunderstanding afterwards.",
            "Don't photograph people while they bathe, pray or perform rites for their dead.",
            "Leave flowers and offerings at the collection points, not in plastic in the river.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How many dips should I take at the Sangam?",
      a: "Customs vary. Many pilgrims take three dips; some take more, or one for each family member. Follow your family's tradition or your purohit's guidance.",
    },
    {
      q: "What is arghya?",
      a: "An offering of water to the rising sun, poured from cupped hands or a lota while standing in the river after bathing.",
    },
    {
      q: "Can pind daan be done at Prayag?",
      a: "Yes. Prayag is one of the principal places for shraddha and pind daan, usually performed at the Sangam with a teerth purohit (Prayagwal).",
    },
    {
      q: "What is veni daan?",
      a: "A Prayag custom in which a married woman offers a small lock of her braided hair at the Triveni as a prayer for a long married life.",
    },
  ],
  related: [
    { label: sections.experiences.label, href: sections.experiences.href, description: "What to witness and take part in" },
    { label: "Prayagwals", href: "/people/prayagwals", description: "The pilgrimage priests who guide the rites" },
    { label: sections.snan.label, href: sections.snan.href, description: "The six great bathing days" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Customs to honour and what to carry" },
  ],
};

// ── Culture & arts ──────────────────────────────────────────────────────────
const cultureArts: Guide = {
  path: interestPath("culture-arts"),
  trail,
  eyebrow: "Explore by interest",
  title: "Culture & Arts of the Magh Mela",
  metaTitle: `Magh Mela Culture & Arts: Katha, Bhajan, Leela, Crafts, Food`,
  description:
    "The culture of the Magh Mela: katha and bhajan, Ram and Krishna leelas, folk music, the art of camp gates and flags, crafts and stalls, Mela food, and the Mela in literature.",
  lead: "The Magh Mela is a festival of faith, and also one of India's great living stages for **sacred storytelling, music, devotional theatre and craft**. In its camps you can hear the Ramcharitmanas sung, watch scenes from the lives of Rama and Krishna performed, see the folk art of decorated gates and flags, and taste the food of a winter fair. As [Mark Twain](/people/mark-twain) noted in 1896, it is \"a fair as well as a religious festival\".",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [maghMelaWiki, ...officialSources] },
  sections: [
    {
      id: "katha-and-storytelling",
      heading: "Katha: the art of sacred storytelling",
      blocks: [
        {
          type: "p",
          text: "A good [kathavachak](/people/kathavachaks) is a scholar, singer and entertainer in one. Over seven or nine days they tell the Ramayana, the Bhagavata or the Shiv Puran, weaving in song, humour, parables and the news of the day, to audiences that can run into thousands. Katha is the Mela's most popular art, and its afternoons belong to it.",
        },
      ],
    },
    {
      id: "music",
      heading: "Bhajan, kirtan and devotional music",
      blocks: [
        {
          type: "p",
          text: "From before dawn until late at night the Mela is full of music: chaupais of the Ramcharitmanas sung to the harmonium, the dholak and the manjira; kirtan groups chanting the divine names; and bhajans in the styles of the many regions pilgrims come from. Every camp has its own sound, and walking through the Mela at dusk is like walking through a festival of devotional music.",
        },
      ],
    },
    {
      id: "leela",
      heading: "Ram leela and Ras leela",
      blocks: [
        {
          type: "p",
          text: "Many camps invite troupes to perform **leela**: devotional theatre that brings the stories of Rama and Krishna to life, with costumed actors, music and narration. Performances are usually free and open, and draw Kalpvasis and pilgrims in the evenings.",
        },
      ],
    },
    {
      id: "visual-culture",
      heading: "Gates, flags and the art of the camps",
      blocks: [
        {
          type: "p",
          text: "The Mela City is built of cloth and bamboo, but its camps compete in display. Institutions raise elaborate **gates** in the shape of temples and palaces; [Prayagwals](/people/prayagwals) fly tall **flags** with their family symbols so their pilgrims can find them; and painted signs, rangoli, marigold garlands and lamps decorate the camps. At night, the lit gates and the reflections on the river make the Mela a sight in itself.",
        },
      ],
    },
    {
      id: "crafts-and-stalls",
      heading: "Crafts, stalls and things to take home",
      blocks: [
        {
          type: "p",
          text: "The [traders](/people/sangam-traders) of the Mela sell what pilgrims need and treasure: rudraksha and tulsi beads, brass and copper lotas, sindoor and bangles, sacred threads, pictures and books of scripture, toys for children, warm shawls, and cans to carry Ganga jal home. Some years also bring government and craft exhibitions.",
        },
      ],
    },
    {
      id: "food",
      heading: "The food of the Mela",
      blocks: [
        {
          type: "p",
          text: "Mela food is vegetarian and mostly simple: hot tea in clay cups, puri with potato sabzi, kachori, jalebi, chaat, and the **khichdi** given and eaten on Makar Sankranti. Kalpvasis cook their own single sattvik meal, and **bhandaras** feed thousands every day as seva. See [On-Ground Essentials](/guides/facilities) for eating safely.",
        },
      ],
    },
    {
      id: "in-literature",
      heading: "The Mela in literature and travel writing",
      blocks: [
        {
          type: "p",
          text: "Writers have described the gathering at Prayag for well over a thousand years: the Chinese pilgrim [Xuanzang](/people/xuanzang) in the 7th century, [Tulsidas](/people/tulsidas) in the Ramcharitmanas, and [Mark Twain](/people/mark-twain) in Following the Equator. Read their accounts in [the history of the Magh Mela](/stories/history-of-magh-mela).",
        },
      ],
    },
    {
      id: "photography",
      heading: "Photographing the Mela with respect",
      blocks: [
        {
          type: "ul",
          items: [
            "Ask before photographing people, and accept a no, especially from sadhus and Kalpvasis in their camps.",
            "Never photograph people while they bathe or perform rites for the dead.",
            "Drones usually need permission; don't fly without it.",
          ],
        },
        {
          type: "p",
          text: "More in [Travellers and Photographers](/people/travellers-and-photographers).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Are there cultural programmes at the Magh Mela?",
      a: "Yes. Katha, bhajan, kirtan and leela performances run daily in the camps. In some years government departments also organise cultural stages and exhibitions; check the administration's announcements.",
    },
    {
      q: "What food is available at the Magh Mela?",
      a: "Vegetarian food: tea, puri-sabzi, kachori, jalebi, chaat and simple meals at stalls, and free meals at bhandaras run by camps and organisations.",
    },
    {
      q: "What can I buy at the Mela?",
      a: "Puja items, rudraksha and tulsi beads, brass lotas, sindoor and bangles, books of scripture, warm shawls, and cans for carrying Ganga jal home.",
    },
  ],
  related: [
    { label: "Kathavachaks", href: "/people/kathavachaks", description: "The storytellers of sacred texts" },
    { label: "Sangam Traders", href: "/people/sangam-traders", description: "The stalls on every path to the river" },
    { label: sections.experiences.label, href: sections.experiences.href, description: "What to witness and take part in" },
    { label: sections.stories.label, href: sections.stories.href, description: "Long reads about the Mela and its people" },
  ],
};

// ── Sacred geography ────────────────────────────────────────────────────────
const sacredGeography: Guide = {
  path: interestPath("sacred-geography"),
  trail,
  eyebrow: "Explore by interest",
  title: "Sacred Geography of Prayag",
  metaTitle: `Sacred Geography of Prayag: Sangam, Ghats, Temples, Banks`,
  description:
    "The sacred geography of Prayagraj: the Triveni Sangam, the two rivers and the unseen Saraswati, the ghats, the fort and Akshayvat, the temples, and Jhusi, Arail and Daraganj.",
  lead: "Prayag is a landscape read as scripture. At its heart is the **Triveni Sangam**, where the muddy Ganga meets the greener Yamuna and, by tradition, the unseen **Saraswati** rises to join them. Around it lie the **ghats**, the **fort** with the undying banyan **Akshayvat**, the temples of **Hanuman**, **Vasuki** and the **goddess**, and the old riverside settlements of **Daraganj**, **Jhusi** and **Arail**. This page is a guide to that geography and how pilgrims move through it.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [sangamWiki, maghMelaWiki, ...officialSources] },
  sections: [
    {
      id: "the-sangam",
      heading: "The Triveni Sangam",
      blocks: [
        {
          type: "p",
          text: "The [Triveni Sangam](/places/triveni-sangam) is the meeting point of three rivers: the **Ganga** from the north, the **Yamuna** from the west, and the **Saraswati**, which tradition holds flows unseen beneath the earth. From a boat you can see the line where the two visible rivers meet, the Ganga paler and the Yamuna darker. The point shifts a little every year with the river, and the Mela is laid out around it.",
        },
      ],
    },
    {
      id: "tirtharaj",
      heading: "Tirtharaj: the king of tirthas",
      blocks: [
        {
          type: "p",
          text: "The Puranas call Prayag **Tirtharaj**, the king of all pilgrimage places, and describe it as the place where Brahma performed a great sacrifice; the name Prayag is often explained as \"the place of the sacrifice\". In the Ramayana, Rama, Sita and Lakshmana stay at the ashram of the sage [Bharadwaj](/people/bharadwaj) here on their way into exile.",
        },
      ],
    },
    {
      id: "the-banks",
      heading: "The banks and their settlements",
      blocks: [
        {
          type: "table",
          caption: "The riverside areas around the Sangam",
          head: ["Area", "Where", "Known for"],
          rows: [
            ["**Daraganj**", "West bank of the Ganga, on the city side", "Prayagwal families, akharas and temples; Prayagraj Sangam railway station; [Nagvasuki Mandir](/places/nagvasuki-mandir)"],
            ["**The fort and Kila Ghat**", "The tongue of land at the Sangam, on the Yamuna bank", "Akbar's fort, the [Akshayvat and Patalpuri](/places/akshayvat-patalpuri), boats to the Sangam"],
            ["**Jhusi**", "East bank of the Ganga", "The ancient Pratishthanpur of tradition; ashrams; Mela sectors"],
            ["**Arail**", "South bank of the Yamuna", "Temples and boat ghats; in recent years a Mela sector and tent cottages"],
          ],
        },
        {
          type: "p",
          text: "Read more about these places and their people in [Riverside Neighbourhoods](/people/riverside-neighbourhoods).",
        },
      ],
    },
    {
      id: "ghats",
      heading: "The ghats",
      blocks: [
        {
          type: "p",
          text: "During the Mela, temporary bathing ghats are laid out along the sands on both rivers, with barricades, changing rooms and watchtowers. Permanent ghats on the city side include [Saraswati Ghat](/places/saraswati-ghat), a stepped ghat on the Yamuna beside the fort and a common starting point for boats. The sacred point itself is reached by boat or from the bathing areas closest to the confluence.",
        },
      ],
    },
    {
      id: "temples",
      heading: "Temples around the Sangam",
      blocks: [
        {
          type: "ul",
          items: [
            "[Bade Hanuman Mandir](/places/bade-hanuman-mandir): the great reclining Hanuman near the Sangam, visited by most pilgrims after their dip.",
            "[Akshayvat and Patalpuri](/places/akshayvat-patalpuri): the undying banyan and an underground temple inside the fort.",
            "[Alopi Devi Mandir](/places/alopi-devi-mandir): a Shakti temple where a wooden cradle is worshipped instead of an image.",
            "[Nagvasuki Mandir](/places/nagvasuki-mandir): the temple of Vasuki, king of serpents, on the Ganga at Daraganj.",
            "[Mankameshwar Mandir](/places/mankameshwar-mandir): a Shiva temple on the Yamuna, near Saraswati Ghat.",
            "[Shankar Viman Mandapam](/places/shankar-viman-mandapam): a multi-storey temple near the Sangam in the South Indian style.",
          ],
        },
      ],
    },
    {
      id: "beyond-the-city",
      heading: "Beyond the city",
      blocks: [
        {
          type: "p",
          text: "Upstream on the Ganga lies **Shringverpur**, where in the Ramayana [Nishadraj Guh](/people/nishadraj-guh) welcomed Rama and ferried him across the river. Pilgrims with more time often add it, and the ashram of Bharadwaj in the city, to their journey.",
        },
      ],
    },
    {
      id: "a-route-for-pilgrims",
      heading: "A simple route for a day",
      blocks: [
        {
          type: "ol",
          items: [
            "Bathe at the Sangam at dawn, or take a boat to the confluence.",
            "Visit Bade Hanuman Mandir.",
            "Go on to the Akshayvat and Patalpuri in the fort, if open to visitors that day.",
            "In the afternoon, visit Alopi Devi or Nagvasuki, or sit at a katha in the camps.",
            "Return to the ghats for the evening aarti.",
          ],
        },
        {
          type: "p",
          text: "See all the [Sacred Sites](/places), with the ones nearest you, and find them in the [Mela Atlas](/map). On the main snan days, follow the police routes and skip the temples if the crowds are heavy.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can you see the Saraswati at the Sangam?",
      a: "No. Tradition holds that the Saraswati flows unseen beneath the earth and joins the Ganga and Yamuna at the Sangam. You can see the meeting of the two visible rivers.",
    },
    {
      q: "Why is Prayag called Tirtharaj?",
      a: "Because the Puranas praise it as the king of all tirthas (pilgrimage places), above all for the meeting of the three sacred rivers.",
    },
    {
      q: "Which temples should I visit near the Sangam?",
      a: "Most pilgrims visit Bade Hanuman Mandir after the dip. Others include the Akshayvat and Patalpuri in the fort, Alopi Devi, Nagvasuki and Mankameshwar.",
    },
  ],
  related: [
    { label: sections.places.label, href: sections.places.href, description: "The Sangam, its ghats and temples" },
    { label: sections.map.label, href: sections.map.href, description: "Sacred sites and stations on the map" },
    { label: "Spiritual Journeys", href: interestPath("spiritual-journeys"), description: "Why pilgrims come, and how" },
    { label: "Riverside Neighbourhoods", href: "/people/riverside-neighbourhoods", description: "Daraganj, Jhusi and Arail" },
  ],
};

/** The interest pages, in the order of the home page's interests. */
export const interestGuides: Guide[] = [spiritualJourneys, ritualsPractices, cultureArts, sacredGeography];

export function getInterestGuide(slug: string): Guide | undefined {
  return interestGuides.find((g) => g.path === interestPath(slug));
}

export const interestSlugs = (): string[] => interestGuides.map((g) => g.path.slice(INTERESTS_BASE.length + 1));
