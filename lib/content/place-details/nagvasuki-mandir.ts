/**
 * Long-form guide: Nagvasuki Mandir ("nagvasuki mandir prayagraj location", "nag vasuki temple",
 * "kaal sarp puja prayagraj"). Research dossier 2026-12-08. Position: OpenStreetMap node
 * 11694433676 (Wikipedia's uncited point is ~100 m east, towards the river). Legends are written
 * as tradition; the Maratha rebuilding follows Amar Ujala (2021, quoting historian Prof. Heramb
 * Chaturvedi). No renovation cost or timings: no official source gives them.
 */
import type { PlaceDetail } from "./types.ts";

export const nagvasukiDetail: PlaceDetail = {
  metaTitle: "Nagvasuki Mandir Prayagraj: Exact Location, Map, Directions, Story",
  description:
    "Nagvasuki (Nag Vasuki) Mandir, Daraganj, Prayagraj: exact location on the map with routes from the station, Sangam and airport, its story, Nag Panchami, Kaal Sarp puja and tips.",
  lead: "**Nagvasuki Mandir** (नागवासुकी मंदिर) is the temple of **Vasuki, king of the serpents**, on the bank of the **Ganga** at the northern end of **Daraganj**, Prayagraj. It stands about **3.5 km north of the Sangam**, beside Sangam Road and the Bakshi Bandh embankment, about **1.8 km on foot from Prayagraj Sangam railway station** and **7.3 km by road from Prayagraj Junction**. Tradition says a pilgrimage to Prayag is not complete without seeing Nagvasuki after the Sangam bath. Below: the exact location on a live map with routes, the legends, the history, Nag Panchami, Kaal Sarp puja and visiting tips.",
  updated: "2026-12-08",
  address: "Nagvasuki Mandir, Sangam Road, north Daraganj (by the Bakshi Bandh), on the Ganga bank, Prayagraj, Uttar Pradesh 211006",
  pinNote:
    "The pin is the temple's position in OpenStreetMap (node 11694433676). The entrance is from the Sangam Road / Bandh side; the temple steps go down to the Ganga.",
  sources: [
    { label: "OpenStreetMap: Nagvasuki temple", href: "https://www.openstreetmap.org/node/11694433676" },
    { label: "Amar Ujala: the Maratha-era renovation (2021)", href: "https://www.amarujala.com/uttar-pradesh/allahabad/nagvasuki-temple-was-renovated-last-by-the-maratha-curse" },
    { label: "ETV Bharat: the story of Nagvasuki temple (2021)", href: "https://www.etvbharat.com/hindi/uttar-pradesh/state/prayagraj/story-of-the-nagvasuki-temple-in-prayagraj/up20210113120213048" },
    { label: "Amar Ujala: Nag Panchami at Nagvasuki (Aug 2026)", href: "https://www.amarujala.com/uttar-pradesh/allahabad/nag-panchami-massive-crowds-throng-shiva-temples-on-nag-panchami-a-rare-coincidence-third-monday-2026-08-17" },
    { label: "Wikipedia: Nagvasuki Temple", href: "https://en.wikipedia.org/wiki/Nagvasuki_Temple" },
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: "Nagvasuki Mandir at a glance",
      blocks: [
        {
          type: "table",
          caption: "Nagvasuki Mandir: key facts",
          head: ["", "Details"],
          rows: [
            ["**Also written**", "Nag Vasuki, Naag Vasuki, Nagavasuki, नागवासुकि"],
            ["**Deity**", "Vasuki, king of the serpents, worn by Shiva around his neck"],
            ["**Exact location**", "North Daraganj, on Sangam Road by the Bakshi Bandh, on the west bank of the Ganga"],
            ["**GPS (OpenStreetMap)**", "25.45672° N, 81.88347° E"],
            ["**From the Sangam**", "About 3.5 km north (2.8 km on foot from Bade Hanuman Mandir)"],
            ["**From Prayagraj Junction**", "About 7.3 km by road"],
            ["**Nearest station**", "Prayagraj Sangam station, about 1.8 km on foot"],
            ["**Big days**", "Nag Panchami (Sawan), Mondays of Sawan, the Magh Mela snan days"],
            ["**Entry**", "Free"],
          ],
        },
      ],
    },
    {
      id: "location",
      heading: "Nagvasuki Mandir location, map and directions",
      blocks: [
        {
          type: "p",
          text: "The temple is at the **northern edge of Daraganj**, where Sangam Road meets the riverside embankment (the Bakshi Bandh), with its steps going down to the **Ganga**. It is north of the Mela area, upstream of the Sangam. Choose where you are starting from to see the route on the map, or tap **Show where I am** to see how far you are and in which direction the temple lies. Your position stays on your phone.",
        },
        { type: "slot", name: "location" },
        {
          type: "callout",
          tone: "info",
          title: "Don't confuse the two stations",
          text: "**Prayagraj Sangam** station (formerly Prayag Ghat) and **Daraganj** station are two different stations next to each other in Daraganj. Either is fine for Nagvasuki; the routes here start from Prayagraj Sangam.",
        },
      ],
    },
    {
      id: "about",
      heading: "About the temple",
      blocks: [
        {
          type: "p",
          text: "In the sanctum is a **black stone image of Vasuki**, the serpent king, with raised hoods and coils. Around him are images of **Shiva and Parvati**, **Ganesha**, and an image of **Bhishma** lying on his bed of arrows. The temple has long been linked with **Asi Madhav**, one of the twelve forms of Vishnu (Madhav) who guard Prayag; in 2024 Asi Madhav was installed in a shrine of his own here.",
        },
        {
          type: "p",
          text: "Pilgrims come here for three reasons. First, the belief that **darshan of Nagvasuki completes the Prayag pilgrimage**. Second, prayers for protection from snakes and from the astrological affliction called **Kaal Sarp dosh**. Third, the **Nag Panchami** festival, when Daraganj fills with devotees carrying milk and puffed grain for the serpent king.",
        },
      ],
    },
    {
      id: "legends",
      heading: "The legends of Nagvasuki",
      blocks: [
        { type: "p", text: "These are the traditions told by the temple's priests and in devotional retellings of the Puranas; they are matters of faith." },
        {
          type: "p",
          text: "**The churning of the ocean.** When the gods and asuras churned the ocean of milk for amrit, the great serpent Vasuki was wound around the mountain as the churning rope. The friction tore his body. At Vishnu's word he came to Prayag to rest, and the waters of the confluence healed him. That is why, devotees say, he lives here still.",
        },
        {
          type: "p",
          text: "**Why the pilgrimage is incomplete without him.** A king of Kashi, Divodasa, is said to have performed penance to take Vasuki to Kashi. The gods pleaded with Vasuki to stay at Prayag. He agreed on two conditions: that every pilgrim, after bathing at the Sangam, would come for his darshan, and that he would be worshipped on the fifth day of the bright half of Sawan, **Nag Panchami**. From this comes the saying that the Sangam bath bears full fruit only after Nagvasuki's darshan.",
        },
        {
          type: "p",
          text: "**Bhogavati tirtha.** When the Ganga came down from Shiva's hair with such force that she would have plunged into the underworld, Vasuki raised his hood and held her, and the place became the **Bhogavati tirtha**. The Prayag chapters of the Matsya and Padma Puranas name Bhogavati and the \"pool of Vasuki\" among Prayag's tirthas. The priests say a Bhogavati pond once lay west of the temple; when the Ganga's flood touches the temple steps, a bath there is held to equal a bath in Bhogavati.",
        },
        {
          type: "p",
          text: "**The emperor who turned back.** The priests also tell that Aurangzeb came to break the image, struck it, and fell senseless when the serpent king appeared before him. Versions differ on the details, and no historical record of the event has been found; it is told as legend.",
        },
      ],
    },
    {
      id: "history",
      heading: "History and renovation",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ancient site.** The Puranic texts on Prayag place a \"Vasuki\" tirtha on this side of the Ganga, and later scholarship places the temple in the Bakshi mohalla on the river bank. Claims that the first temple dates from the 10th century are often repeated but not documented.",
            "**Maratha rebuilding (18th century).** In 1739 the Maratha general **Raghoji Bhonsle** of Nagpur attacked Allahabad. As historian Prof. Heramb Chaturvedi told Amar Ujala, the story goes that he then fell seriously ill, and his royal priest **Shridhar** vowed to rebuild Nagvasuki; after the king recovered, the temple was renovated and pucca ghats built down to the river. Some accounts call the rebuilder \"Shridhar Bhonsle\" instead.",
            "**Later repairs.** The temple has been repaired several times since, including by a former local MP.",
            "**Maha Kumbh 2025.** The temple and its courtyard were renovated and beautified by the Prayagraj Development Authority ahead of the Maha Kumbh, together with other old temples of the city. The final cost has not been officially published.",
            "**Magh Mela 2027.** Planning reports in 2026 spoke of a Mela sector opposite the Nagvasuki temple, which would bring the Mela to its doorstep.",
          ],
        },
      ],
    },
    {
      id: "nag-panchami",
      heading: "Nag Panchami and the festivals",
      blocks: [
        {
          type: "p",
          text: "**Nag Panchami** (Shukla Panchami of Sawan, July–August) is the temple's great day. A fair spreads through Daraganj; queues form before dawn; devotees offer **milk, lava (puffed grain), flowers, turmeric, kumkum and bel leaves**; and priests perform Rudrabhishek, havan and Kaal Sarp shanti through the day, ending with an evening shringar and maha-aarti. In 2026 Nag Panchami fell on a Monday of Sawan and drew especially large crowds. Many devotees also visit the **Takshak Teerth (Bada Shivala)** at Dariyabad on the same day.",
        },
        {
          type: "ul",
          items: [
            "**Sawan (Shravan):** Rudrabhishek and Mahabhishek, especially on Mondays.",
            "**Every Panchami:** special worship of the serpent king each month.",
            "**Magh Mela, Kumbh and Maha Kumbh:** lakhs of pilgrims come here after the Sangam bath, following the tradition above.",
          ],
        },
      ],
    },
    {
      id: "kaal-sarp",
      heading: "Kaal Sarp dosh puja at Nagvasuki",
      blocks: [
        {
          type: "p",
          text: "In Hindu astrology, **Kaal Sarp dosh** is said to arise when all the planets in a birth chart fall between Rahu and Ketu. Devotees believe that darshan and puja at Nagvasuki ease it, and the temple is one of the best known places in north India for this puja. Offering a **silver pair of serpents (nag-nagin)** on Nag Panchami is a common vow.",
        },
        {
          type: "ul",
          items: [
            "The puja is done by the temple's priests or by priests you bring. Agree the dakshina and what it includes before you begin.",
            "Nag Panchami and the Mondays of Sawan are the most popular days, and the busiest.",
            "Be wary of agents who approach you outside promising special pujas; speak to the priests inside the temple.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "This page describes what devotees believe and practise. It is not astrological advice.",
        },
      ],
    },
    {
      id: "visiting",
      heading: "Visiting: timings, dress and tips",
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "Timings: check locally",
          text: "Published timings for Nagvasuki disagree with one another. The temple usually opens early in the morning, may close for a few hours in the afternoon, and stays open into the evening; on Nag Panchami and in Sawan it keeps longer hours. Confirm at the temple before planning around a time.",
        },
        {
          type: "checklist",
          items: [
            "Leave footwear outside; wear shoes you can slip off",
            "Dress modestly",
            "Carry milk or flowers if you wish to offer them; small stalls outside sell them",
            "Don't photograph inside the sanctum unless the priests allow it",
            "In the monsoon the Ganga can reach the temple steps: don't go down to the water",
            "On Nag Panchami expect police barricading and long queues; go very early",
          ],
        },
      ],
    },
    {
      id: "nearby",
      heading: "Nearby temples and a Daraganj walk",
      blocks: [
        {
          type: "p",
          text: "Daraganj is the old priests' quarter on the Ganga, and Nagvasuki is the natural start or end of a walk through it. Distances are straight-line or on-foot distances worked out on OpenStreetMap and are approximate.",
        },
        {
          type: "table",
          caption: "Places near Nagvasuki Mandir",
          head: ["Place", "What it is", "Distance"],
          rows: [
            ["Dashashwamedh Ghat and temple", "Ghat and Shiva temple on the Ganga in Daraganj", "About 1.1 km south"],
            ["Veni Madhav Mandir", "Vishnu (Madhav) temple on Nirala Marg, a stop on the Prayag pilgrimage", "About 1.2 km south"],
            ["Prayagraj Sangam station", "Closest railway station", "About 1.8 km on foot"],
            ["[Alopi Devi Mandir](/places/alopi-devi-mandir)", "The goddess worshipped as a cradle, Alopibagh", "About 2 km"],
            ["[Bade Hanuman Mandir](/places/bade-hanuman-mandir)", "Reclining Hanuman by the Sangam", "About 2.8 km on foot"],
            ["[Akshayvat and Patalpuri](/places/akshayvat-patalpuri)", "The undying banyan in the fort", "About 3 km"],
            ["[Triveni Sangam](/places/triveni-sangam)", "The confluence and bathing ghats", "About 3.5 km"],
          ],
        },
        {
          type: "p",
          text: "A traditional round on a Mela day: bathe at the [Sangam](/places/triveni-sangam), visit [Bade Hanuman](/places/bade-hanuman-mandir), walk north through Daraganj past Veni Madhav and Dashashwamedh, and finish at Nagvasuki on the river. All are on the [Mela Atlas](/map).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Where exactly is Nagvasuki Mandir in Prayagraj?",
      a: "At the northern end of Daraganj, on Sangam Road beside the Bakshi Bandh embankment, on the west bank of the Ganga. Its OpenStreetMap position is 25.45672° N, 81.88347° E. The map on this page shows it with routes.",
    },
    {
      q: "How far is Nagvasuki temple from the Sangam?",
      a: "About 3.5 km north of the confluence; about 2.8 km on foot from Bade Hanuman Mandir at the Sangam.",
    },
    {
      q: "Which railway station is nearest to Nagvasuki Mandir?",
      a: "Prayagraj Sangam station, about 1.8 km on foot. Daraganj station is right next to it. Prayagraj Junction is about 7.3 km by road.",
    },
    {
      q: "How do I reach Nagvasuki temple from Prayagraj Junction?",
      a: "About 7.3 km by auto or taxi, through the city via Lowther Road and Hashimpur Road to the Bakshi Bandh and Sangam Road. See the route on this page.",
    },
    {
      q: "What are the Nagvasuki temple timings?",
      a: "It usually opens early in the morning and stays open into the evening, but published timings disagree, and hours change on Nag Panchami and in Sawan. Check at the temple.",
    },
    {
      q: "Why is the Prayag pilgrimage incomplete without Nagvasuki darshan?",
      a: "By tradition, Vasuki agreed to stay at Prayag only if every pilgrim visited him after bathing at the Sangam. So devotees complete the Sangam bath with darshan of Nagvasuki.",
    },
    {
      q: "Can Kaal Sarp dosh puja be done at Nagvasuki?",
      a: "Yes. Devotees believe puja here eases Kaal Sarp dosh. Priests perform it through the year, most of all on Nag Panchami and the Mondays of Sawan. Agree the dakshina before starting.",
    },
    {
      q: "When is the Nag Panchami fair at Nagvasuki?",
      a: "On Nag Panchami, the fifth day of the bright fortnight of Sawan (July or August). The date changes each year with the lunar calendar.",
    },
    {
      q: "Who rebuilt Nagvasuki temple?",
      a: "Local history credits the 18th-century rebuilding to Shridhar, the royal priest of the Maratha general Raghoji Bhonsle of Nagpur, after 1739; some accounts call him Shridhar Bhonsle. It was renovated again before the Maha Kumbh 2025.",
    },
    {
      q: "Is there an entry fee at Nagvasuki Mandir?",
      a: "No. Entry is free.",
    },
    {
      q: "Can I walk to Nagvasuki from the Magh Mela?",
      a: "Yes, from the northern part of the Mela and from Daraganj. From Bade Hanuman Mandir it is about 2.8 km on foot through Daraganj. On snan days follow the police routes.",
    },
  ],
  directions: [
    {
      id: "prayagraj-junction",
      time: "20–40 minutes by auto or taxi",
      steps: [
        "Leave by the **city side (Leader Road)** exit and take an auto, e-rickshaw or taxi. Ask for **Nagvasuki Mandir, Daraganj**.",
        "The route crosses the city by **Leader Road**, **Kamla Nehru Road** and **Lowther Road**, then **Hashimpur Road** towards the Ganga.",
        "Join the **Bakshi Bandh** (the riverside embankment road) and turn onto **Sangam Road**.",
        "The temple is just off Sangam Road on the river side. Walk the last few metres down the lane to the gate.",
      ],
    },
    {
      id: "civil-lines-bus-station",
      time: "15–30 minutes by auto",
      steps: [
        "From the Civil Lines bus station take an auto or e-rickshaw east along **Lowther Road**.",
        "Continue on **Hashimpur Road** to the **Bakshi Bandh**, then onto **Sangam Road** to the temple.",
      ],
    },
    {
      id: "prayagraj-sangam-station",
      time: "About 25 minutes on foot",
      steps: [
        "Leave Prayagraj Sangam station on the **Daraganj** side.",
        "Walk north through the lanes of **Daraganj** (the route uses Kachhi Sadak), keeping the Ganga on your right.",
        "Reach **Sangam Road** at the northern end of Daraganj; the temple is on the river side.",
      ],
    },
    {
      id: "bade-hanuman",
      time: "About 35–40 minutes on foot, or an e-rickshaw",
      steps: [
        "From Bade Hanuman Mandir at the Sangam, head north into **Daraganj**.",
        "Walk up through Daraganj past **Veni Madhav** and **Dashashwamedh** temples, staying near the river.",
        "Continue to the northern end of Daraganj and Sangam Road; Nagvasuki is on the riverbank. On snan days follow the police one-way routes.",
      ],
    },
    {
      id: "prayagraj-airport",
      time: "50–75 minutes by taxi",
      steps: [
        "From Prayagraj Airport at Bamrauli take a taxi east along the **Grand Trunk (GT) Road**.",
        "Cross the **Chaufatka railway flyover** and continue through the city.",
        "Head to Daraganj and **Sangam Road**; the temple is on the river side at its northern end.",
      ],
    },
  ],
};
