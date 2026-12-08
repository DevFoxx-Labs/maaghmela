/**
 * Long-form guide: Alopi Devi Mandir ("alopi mata temple", "alop shankari", "alopi devi mandir
 * kaha hai"). Research dossier 2026-12-08. Many details about this temple exist only on travel
 * and devotional sites: those are written as tradition or "check locally", never as fact.
 * The Shakti Peeth claim is disputed (Lalita Devi, Meerapur) and the page says so.
 * Opening and aarti times conflict between sources, so none are given.
 */
import type { PlaceDetail } from "./types.ts";

export const alopiDeviDetail: PlaceDetail = {
  metaTitle: "Alopi Devi Mandir Prayagraj: Alopi Mata Temple Location, Story",
  description:
    "Alopi Devi (Alop Shankari) Mandir, Alopibagh, Prayagraj: location map and directions, why a cradle is worshipped instead of an idol, Shakti Peeth story, Navratri and visiting tips.",
  lead: "**Alopi Devi Mandir** (अलोपी देवी मंदिर), also called **Alop Shankari** or **Alopi Mata temple**, is a goddess temple at **Alopibagh in Prayagraj**, about **2–3 km north-west of the Triveni Sangam** and close to Prayagraj Sangam railway station (PYGS). It is famous because there is **no idol**: devotees worship a **wooden cradle (palna or doli)** covered in a red cloth, hanging over a small sacred pool. Many devotees count it among the Shakti Peeths. Below are its location with a route map, the stories behind it, the rituals, and tips for visiting during the Magh Mela.",
  updated: "2026-12-08",
  address: "Alopibagh, near the Alopibagh chauraha and flyover (Fort Road side), Prayagraj, Uttar Pradesh 211006",
  pinNote:
    "Approximate: the temple is not yet on OpenStreetMap, so the pin comes from a published temple listing and matches the official description (about 3 km north-west of the Sangam). Ask for \"Alopi Devi Mandir\" or \"Alop Shankari\" at the Alopibagh chauraha; everyone knows it.",
  sources: [
    { label: "Maha Kumbh 2025 (kumbh.gov.in): places to see", href: "https://kumbh.gov.in/en/placestosee" },
    { label: "Amar Ujala: Navratri at Alop Shankari temple (Oct 2026)", href: "https://www.amarujala.com/uttar-pradesh/allahabad/goddess-shailaputri-worshipped-on-the-first-day-of-shardiya-navratri-devotees-throng-the-alop-shankari-temple-2026-10-11" },
    { label: "ETV Bharat: a Shakti Peeth without an idol (2023)", href: "https://www.etvbharat.com/hindi/uttar-pradesh/state/prayagraj/shaktipeeth-without-idol-in-prayagraj-alop-shankari-temple-cradle-worshiped-in-temple/up20231021213937435435139" },
    { label: "Wikipedia: Alopi Devi Mandir", href: "https://en.wikipedia.org/wiki/Alopi_Devi_Mandir" },
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: "Alopi Devi Mandir at a glance",
      blocks: [
        {
          type: "table",
          caption: "Alopi Devi Mandir: key facts",
          head: ["", "Details"],
          rows: [
            ["**Other names**", "Alop Shankari, Alopshankari Devi, Alopi Mata; some South Indian pilgrims say Maheshwari Mata"],
            ["**Deity**", "The Goddess (Devi), worshipped in the form of a cradle, with a yantra in the pool beneath it"],
            ["**Where**", "Alopibagh, Prayagraj 211006, between the Grand Trunk Road and Daraganj"],
            ["**From the Sangam**", "About 2 km on foot from Bade Hanuman Mandir; 2–3 km north-west of the confluence"],
            ["**From Prayagraj Junction**", "About 5 km by road (routed on OpenStreetMap)"],
            ["**Nearest station**", "Prayagraj Sangam station, about 1.1 km on foot"],
            ["**Managed by**", "Shri Panchayati Akhara Mahanirvani, as reported by local media"],
            ["**Busiest times**", "Both Navratris; Fridays, and Mondays or Tuesdays (sources differ); snan days of the Magh Mela"],
            ["**Entry**", "Free"],
          ],
        },
      ],
    },
    {
      id: "location",
      heading: "Where is Alopi Devi Mandir? Map and directions",
      blocks: [
        {
          type: "p",
          text: "Alopi Devi Mandir stands in the **Alopibagh** neighbourhood, on the city side of the Ganga between the Grand Trunk (GT) Road and Daraganj. The locality takes its name from the temple. Choose your starting point to see the route; tap **Show where I am** to see how far you are and in which direction it lies. Your position stays on your phone.",
        },
        { type: "slot", name: "location" },
      ],
    },
    {
      id: "no-idol",
      heading: "Why there is no idol: the cradle of the Goddess",
      blocks: [
        {
          type: "p",
          text: "Walk into the sanctum and you will not find a statue. In its place a **wooden cradle**, draped in a red chunri, hangs above a small square **kund** (sacred pool). Local accounts say a **Shri Yantra** lies in the kund beneath it. Devotees bow to the cradle as the Goddess herself, ring the bells, and take a few drops of the kund water as prasad.",
        },
        {
          type: "p",
          text: "The name explains why. *Alop* or *alopi* means \"one who vanished\". Every story told about the temple is about something that disappeared at this spot, and the empty cradle stands for a goddess who is present though she cannot be seen. A priest of the temple has offered another reading: that here the merit (punya) earned by worship never disappears.",
        },
        {
          type: "callout",
          tone: "info",
          title: "A temple of the unseen, beside a river of the unseen",
          text: "Pilgrims often link the cradle with the **Saraswati**, the river believed to join the Ganga and Yamuna at the Sangam invisibly. Both are honoured at Prayag precisely because they cannot be seen.",
        },
      ],
    },
    {
      id: "legends",
      heading: "The stories of Alopi Devi",
      blocks: [
        {
          type: "p",
          text: "These are the traditions devotees tell; they are matters of faith, not recorded history.",
        },
        {
          type: "p",
          text: "**The Shakti Peeth story.** When Sati, daughter of King Daksha, gave up her life in the fire of her father's yajna, Shiva wandered the world carrying her body in grief. To end his sorrow, Vishnu sent his Sudarshan chakra to divide the body, and wherever a part fell a **Shakti Peeth** arose. Devotees of Alopi Devi say a part of Sati's hand fell here (accounts differ on whether it was the fingers or the right palm) and then vanished, so the Goddess is worshipped as Alop Shankari, \"the Shankari who disappeared\". Some tellings add that this was the last part to fall.",
        },
        {
          type: "p",
          text: "**The bride who vanished.** A folk story tells of a wedding party crossing the forest that once covered this area. Robbers attacked it, and when they tore open the bride's palanquin (doli) it was empty: the bride had vanished. The people of the area took her for the Goddess, built a shrine where the doli stood, and worshipped the doli itself. This is why, the story says, the temple has a cradle and no image.",
        },
        {
          type: "p",
          text: "**The wish-granting pool.** Devotees believe that prayers made at the kund are answered, and some offer panchagavya, the five products of the cow, into it when making a vow.",
        },
      ],
    },
    {
      id: "shakti-peeth",
      heading: "Is Alopi Devi a Shakti Peeth?",
      blocks: [
        {
          type: "p",
          text: "Many devotees, local priests and devotional sources count Alopi Devi as the **Prayag Shakti Peeth**, and some include it among the eighteen great Shakti Peeths. But the claim is contested, and it is fair to know both sides.",
        },
        {
          type: "table",
          caption: "Claims to the Prayag Shakti Peeth",
          head: ["Temple", "What its devotees say"],
          rows: [
            ["**Alopi Devi (Alopibagh)**", "Sati's hand (fingers or palm) fell here and vanished; the Goddess is worshipped as a cradle"],
            ["**Lalita Devi (Meerapur)**", "Sati's fingers fell here; the Goddess is Lalita, which is the name the traditional Shakti Peeth lists give for Prayag"],
            ["**Kalyani Devi**", "Also named by some local traditions"],
          ],
        },
        {
          type: "p",
          text: "The old lists of Shakti Peeths say that at Prayag Sati's **fingers** fell, the Goddess is **Lalita** and the Bhairava is **Bhava**. They name the place, not a particular temple. So each temple's devotees read the tradition as theirs. Whichever view you hold, Alopi Devi is one of the most revered goddess temples of Prayagraj, and many pilgrims visit both it and Lalita Devi.",
        },
      ],
    },
    {
      id: "history",
      heading: "History of the temple",
      blocks: [
        {
          type: "p",
          text: "The age of the shrine is not recorded with certainty. Devotional accounts say a small shrine with a hanging cradle stood here long before the present building, and some connect its rebuilding with the **Maratha** patrons who restored the Sangam's ghats and temples in the late 18th and 19th centuries. No dated inscription or official record confirming a year has been found, so treat any single date you read with caution.",
        },
        {
          type: "ul",
          items: [
            "The temple is run by the **Shri Panchayati Akhara Mahanirvani**, one of the Shaiva akharas, whose mahants serve as its custodians. See [Akharas](/discover/akharas).",
            "The complex also has shrines of **Sheetla Mata**, **Hanuman (Bajrangbali)** and **Lalteshwar Mahadev**, worshipped as the Bhairava of the temple.",
            "For the Maha Kumbh 2025 the government lit up the temple's façade as one of the city's major shrines, and in 2026 the Uttar Pradesh government included it among goddess temples planned for visitor facilities.",
            "Footfall has grown sharply in recent years: officials and priests quoted in the press spoke of over six lakh visitors in 2024 and over eleven lakh in the Maha Kumbh year 2025.",
          ],
        },
      ],
    },
    {
      id: "rituals",
      heading: "Rituals, offerings and festivals",
      blocks: [
        {
          type: "table",
          caption: "What devotees do at Alopi Devi",
          head: ["Ritual", "What it is"],
          rows: [
            ["**Raksha sutra (kalawa)**", "Devotees tie a red protective thread and make a wish; the belief is that the Goddess protects you while the thread stays tied"],
            ["**Offerings**", "Flowers, coconut and a red chunri; married women often offer sindoor. Ask at the temple what is accepted"],
            ["**Kund water**", "A few drops of the sacred pool's water are taken as prasad"],
            ["**Mundan**", "Children's first-haircut ceremonies are held here"],
            ["**Newlyweds and couples**", "Newly married couples come for blessings, and couples pray here for children"],
          ],
        },
        {
          type: "p",
          text: "**Navratri** is the high point of the year. In both **Chaitra Navratri** (March–April) and **Sharad (Shardiya) Navratri** (September–October) the queues stretch along the road from before dawn, the cradle is decorated, and a fair grows up outside. Priests quoted in 2026 spoke of tens of thousands of devotees a day, rising on Ashtami and Navami. A weekly **\"Mata ka mela\"** crowd also gathers on Fridays and, according to different sources, on Mondays or Tuesdays.",
        },
        {
          type: "p",
          text: "During the **Magh Mela** many pilgrims and Kalpvasis add Alopi Devi to their round of the temples after bathing at the Sangam, especially on snan days. See [Rituals and Practices](/interests/rituals-practices) for the wider customs of Prayag.",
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
          text: "Published opening and aarti times for Alopi Devi disagree with one another. The temple usually opens early in the morning and stays open into the late evening, with morning and evening aarti, but hours change in Navratri and on festivals. Confirm at the temple or with your hotel before planning around a time.",
        },
        {
          type: "checklist",
          items: [
            "Footwear is left outside; there are stalls nearby that keep shoes",
            "Dress modestly; cover shoulders and knees",
            "Don't photograph inside the sanctum unless the priests allow it",
            "Carry a little cash for offerings and the shoe stall",
            "Go early in the morning on Navratri and snan days to avoid the longest queues",
            "Keep children close in the queue; the approach road is busy with traffic",
          ],
        },
      ],
    },
    {
      id: "with-the-mela",
      heading: "Combining Alopi Devi with the Sangam and Magh Mela",
      blocks: [
        {
          type: "p",
          text: "Alopi Devi lies on the way between the city and the Sangam, so it fits easily into a day at the Mela. A common round is: bathe at the [Triveni Sangam](/places/triveni-sangam) early, visit [Bade Hanuman](/places/bade-hanuman-mandir) beside it, then take an e-rickshaw or walk about 2 km to Alopi Devi, and continue to [Nagvasuki](/places/nagvasuki-mandir) on the Ganga bank at Daraganj.",
        },
        {
          type: "table",
          caption: "Places near Alopi Devi Mandir",
          head: ["Place", "What it is", "Distance"],
          rows: [
            ["Prayagraj Sangam station", "Closest railway station", "About 1.1 km on foot"],
            ["[Bade Hanuman Mandir](/places/bade-hanuman-mandir)", "Reclining Hanuman by the Sangam", "About 2 km on foot"],
            ["[Triveni Sangam](/places/triveni-sangam)", "The confluence and bathing ghats", "2–3 km"],
            ["[Nagvasuki Mandir](/places/nagvasuki-mandir)", "Temple of the serpent king Vasuki, Daraganj", "About 2 km"],
            ["Veni Madhav Mandir", "Vishnu temple in Daraganj, a stop on the Prayag pilgrimage", "About 1 km"],
            ["Lalita Devi Mandir", "Goddess temple at Meerapur, the other Shakti Peeth claimant", "About 3 km"],
          ],
        },
        {
          type: "p",
          text: "On the main snan days the police close roads around the Mela and Daraganj. Vehicles may not get close; be ready to walk. The full map of the area is on the [Mela Atlas](/map).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Where is Alopi Devi temple in Prayagraj?",
      a: "In Alopibagh, near the Alopibagh chauraha and flyover, between the GT Road and Daraganj. It is about 2–3 km north-west of the Triveni Sangam, about 1.1 km from Prayagraj Sangam station and about 5 km by road from Prayagraj Junction.",
    },
    {
      q: "Why is there no idol in Alopi Devi temple?",
      a: "Because the Goddess here is the one who vanished (alop). Devotees worship a wooden cradle hanging over a sacred pool instead of an image; the stories say a part of Sati, or a bride in her palanquin, disappeared at this spot.",
    },
    {
      q: "Is Alopi Devi a Shakti Peeth?",
      a: "Many devotees count it as the Prayag Shakti Peeth. The claim is contested: the Lalita Devi temple at Meerapur makes the same claim, and the traditional lists name the Goddess at Prayag as Lalita without naming a temple.",
    },
    {
      q: "Which part of Sati fell at Alopi Devi?",
      a: "Devotees say a part of her hand: some say the fingers, others the right palm. The traditional lists say the fingers fell at Prayag.",
    },
    {
      q: "What are the timings of Alopi Devi temple?",
      a: "It usually opens early in the morning and stays open into the late evening, but published timings disagree and hours change in Navratri. Check at the temple before planning around a time.",
    },
    {
      q: "How far is Alopi Devi temple from the Sangam?",
      a: "About 2 km on foot from Bade Hanuman Mandir at the Sangam, or a short e-rickshaw ride.",
    },
    {
      q: "How do I reach Alopi Devi temple from Prayagraj Junction?",
      a: "It is about 5 km by road through the old city and along the GT Road; an auto or taxi takes 15–30 minutes outside festival traffic. See the map and written directions on this page.",
    },
    {
      q: "Why do devotees tie a thread at Alopi Devi?",
      a: "The red raksha sutra is tied while making a wish; devotees believe the Goddess protects them as long as it stays tied.",
    },
    {
      q: "Is there an entry fee at Alopi Devi Mandir?",
      a: "No. Entry is free.",
    },
    {
      q: "When is Alopi Devi temple most crowded?",
      a: "During Chaitra and Sharad Navratri, especially Ashtami and Navami; on Fridays; and on the snan days of the Magh Mela.",
    },
    {
      q: "Who manages Alopi Devi temple?",
      a: "Local media report that it is run by the Shri Panchayati Akhara Mahanirvani, one of the Shaiva akharas.",
    },
  ],
  directions: [
    {
      id: "prayagraj-junction",
      time: "15–30 minutes by auto or taxi",
      steps: [
        "Leave by the **city side (Leader Road)** exit, where autos and e-rickshaws wait. Ask for **Alopi Devi Mandir** or **Alopibagh**.",
        "The route goes east through the old city on **Leader Road** and **Hewett Road**, then joins the **Grand Trunk (GT) Road**.",
        "Follow the GT Road east to **Alopibagh**. The temple is near the Alopibagh chauraha and flyover; ask anyone for \"Alop Shankari\".",
      ],
    },
    {
      id: "civil-lines-bus-station",
      time: "10–20 minutes by auto",
      steps: [
        "From the Civil Lines bus station take an auto or e-rickshaw east along **MG Marg**.",
        "Continue towards **Alopibagh**; the temple is near the chauraha and flyover.",
      ],
    },
    {
      id: "prayagraj-sangam-station",
      time: "About 15 minutes on foot",
      steps: [
        "Leave Prayagraj Sangam station and head west along **Sangam Road** towards Alopibagh.",
        "After about 1 km you reach the Alopibagh area; the temple is near the chauraha. Ask for Alopi Devi.",
      ],
    },
    {
      id: "bade-hanuman",
      time: "About 25 minutes on foot, or a short e-rickshaw ride",
      steps: [
        "From Bade Hanuman Mandir walk up from the Sangam area towards the city, keeping the fort on your left.",
        "Head north-west towards **Alopibagh**; e-rickshaws run this way all day during the Mela.",
        "On snan days follow the police one-way routes out of the Mela area first.",
      ],
    },
    {
      id: "prayagraj-airport",
      time: "40–60 minutes by taxi",
      steps: [
        "From Prayagraj Airport at Bamrauli take a taxi east along the **Grand Trunk (GT) Road**.",
        "Cross the **Chaufatka railway flyover** and stay on the GT Road through the city to **Alopibagh**.",
      ],
    },
  ],
};
