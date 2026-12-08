/**
 * Long-form guide: Triveni Sangam ("sangam mela prayagraj", "triveni sangam", "sangam prayagraj
 * kaise jaye"). Research dossier 2026-12-08; sources listed below. No boat fares (no official
 * notice), no 2027 dates (they live in edition.ts), crowd figures only as "official claims".
 */
import type { PlaceDetail } from "./types.ts";

export const triveniSangamDetail: PlaceDetail = {
  metaTitle: "Triveni Sangam Prayagraj: Sangam Mela Guide, How to Reach, Snan",
  description:
    "Triveni Sangam, Prayagraj: where the Ganga and Yamuna meet, the Sangam Mela (Magh Mela and Kumbh), how to reach by road, rail and air, boats, snan, rituals and safety.",
  lead: "The **Triveni Sangam** (त्रिवेणी संगम) in Prayagraj is where the **Ganga** and the **Yamuna** meet, and where tradition says the unseen **Saraswati** joins them from below. It lies on the sandbanks just east of the Mughal-era fort, about **6.5 km by road from Prayagraj Junction**. Every year in the month of Magh (January–February) a tent city rises around it for the **Magh Mela**, the \"Sangam mela\"; every six and twelve years the same gathering becomes the Kumbh. This guide covers the place, its story, the Mela, how to get there with a route map, bathing, boats, rituals and safety.",
  updated: "2026-12-08",
  address: "Sangam area, beside the Allahabad (Akbar's) Fort, Kydganj–Daraganj side, Prayagraj, Uttar Pradesh",
  pinNote:
    "The pin is the end of the road near Bade Hanuman Mandir and Kila Ghat, where vehicles stop (OpenStreetMap). The water's edge moves every year; the last stretch over the sands is on foot.",
  sources: [
    { label: "Prayagraj district: Sangam", href: "https://prayagraj.nic.in/tourist-place/sangam/" },
    { label: "Prayagraj district: top attractions", href: "https://prayagraj.nic.in/top-attractions/" },
    { label: "UNESCO: Kumbh Mela (2017)", href: "https://ich.unesco.org/en/RL/kumbh-mela-01258" },
    { label: "Wikipedia: Prayagraj (history, with citations)", href: "https://en.wikipedia.org/wiki/Prayagraj" },
    { label: "All India Radio: Magh Mela 2026 concludes", href: "https://www.newsonair.gov.in/prayagraj-over-4-million-devotees-take-holy-dip-as-magh-mela-concludes-on-maha-shivratri" },
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: "Triveni Sangam at a glance",
      blocks: [
        {
          type: "table",
          caption: "Triveni Sangam: key facts",
          head: ["", "Details"],
          rows: [
            ["**What it is**", "The confluence of the Ganga and the Yamuna; by tradition the hidden Saraswati is the third river"],
            ["**Where**", "East of the fort, below the Daraganj bank, Prayagraj, Uttar Pradesh"],
            ["**From Prayagraj Junction**", "About 6.5 km by road (routed on OpenStreetMap); 20–40 minutes without Mela traffic"],
            ["**Nearest station**", "Prayagraj Sangam station, about 1.4 km on foot to the road end"],
            ["**Entry**", "Free. You pay only for a boat, if you take one"],
            ["**Main season**", "The Magh Mela, every year in Magh (January–February); see the [snan dates](/snan-dates)"],
            ["**Also called**", "Sangam, Triveni, Prayag, \"Tirthraj\" (king of pilgrimage places)"],
          ],
        },
      ],
    },
    {
      id: "location",
      heading: "Location, map and directions",
      blocks: [
        {
          type: "p",
          text: "Choose where you are starting from to see the route on the map. Tap **Show where I am** to see how far you are and in which direction the Sangam lies; your position stays on your phone. The written directions below the map give the same routes.",
        },
        { type: "slot", name: "location" },
      ],
    },
    {
      id: "what-is-the-sangam",
      heading: "What is the Triveni Sangam?",
      blocks: [
        {
          type: "p",
          text: "Sangam means \"meeting\" and Triveni means \"three braids\". Two rivers you can see, the **Ganga** coming down from the north and the **Yamuna** coming from the west past the fort, meet here and flow on together as the Ganga towards Varanasi. The third, the **Saraswati**, is believed to flow unseen beneath the earth and join them from below, which is why the meeting point is called Triveni.",
        },
        {
          type: "p",
          text: "Standing in a boat at the meeting point you can usually see the line where the waters touch: the two rivers carry different silt and look different in colour. The district administration describes the brown water of the Ganga meeting the green water of the Yamuna; others describe the Ganga as pale and the Yamuna as darker. Both agree the difference is easy to see. The Yamuna is the deeper of the two near the confluence and the Ganga the shallower, which is why the bathing places are on the Ganga side.",
        },
        {
          type: "p",
          text: "The confluence is not fixed. The rivers bring down and remove sand every monsoon, so the spit of land at the meeting point (often called the \"Sangam nose\") and the bathing ghats are laid out afresh each year after the floods recede. A study of satellite images from 1975 to 2000 found the Sangam had moved hundreds of metres to the west over those decades, and the river has shifted again since. That is why no map of the bathing area is valid for more than one season.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Why \"Prayag\" and \"Prayagraj\"?",
          text: "Prayag is usually explained as \"the place of sacrifice\": tradition holds that Brahma performed his first yajna here. Because the Puranas call it the king of all tirthas, it is also called **Tirthraj**. Akbar built the fort here in 1583–84 and named the town Ilahabas, later Allahabad; the Uttar Pradesh government restored the name **Prayagraj** in October 2018.",
        },
      ],
    },
    {
      id: "history",
      heading: "The Sangam in scripture and history",
      blocks: [
        {
          type: "p",
          text: "The Sangam is one of the oldest named pilgrimage places in India. A supplementary verse of the Rig Veda speaks of those who bathe where the white and the dark rivers flow together rising to heaven. Scholars read the white and dark rivers as the Ganga and the Yamuna; the Arya Samaj tradition reads the verse in a yogic sense instead.",
        },
        {
          type: "ul",
          items: [
            "**Mahabharata:** the pilgrimage chapters praise bathing at Prayag in the month of Magh, and elsewhere add that the true pilgrimage is also inward, a \"tirtha of the heart\".",
            "**Matsya Purana:** ten chapters (103–112), the *Prayag Mahatmya*, are told by the sage Markandeya to Yudhishthira. They describe the merit of bathing at the confluence, especially in Magh. A parallel text is found in the Padma Purana.",
            "**Xuanzang (7th century):** the Chinese pilgrim described Prayaga as a great city with many temples, a sandy \"great place of almsgiving\" at the confluence, and the king Harsha giving away his wealth there.",
            "**Mughal period:** Akbar visited in 1575 and laid out the fort beside the Sangam in 1583–84. An inscription of about the same time on the Ashoka pillar inside the fort mentions the Magh Mela at Prayag.",
            "**19th century onwards:** the annual Magh Mela grew into the Kumbh (every 12 years) and Ardh Kumbh (6 years) in the form we know today. In 2017 UNESCO inscribed the Kumbh Mela on its list of the Intangible Cultural Heritage of Humanity.",
          ],
        },
        {
          type: "p",
          text: "Read more about the land around the confluence in [Sacred Geography of Prayag](/interests/sacred-geography).",
        },
      ],
    },
    {
      id: "sangam-mela",
      heading: "The Sangam Mela: Magh Mela, Kumbh and Maha Kumbh",
      blocks: [
        {
          type: "p",
          text: "When people search for the \"Sangam mela\" they usually mean the **Magh Mela**, the fair held on the sands around the confluence every year in the Hindu month of Magh. It begins around Paush Purnima or Makar Sankranti in January and ends on Maha Shivratri in February or March. For these six or seven weeks the dry riverbed becomes a planned city of tents with roads, pontoon bridges over the Ganga, electricity, water, hospitals and police stations.",
        },
        {
          type: "table",
          caption: "The gatherings at the Sangam",
          head: ["Gathering", "How often", "What is different"],
          rows: [
            ["**Magh Mela**", "Every year, in Magh", "Kalpvasis keep a month-long vow by the river; saints' camps; six main snan days"],
            ["**Kumbh** (formerly called Ardh Kumbh)", "Every 6 years", "A much larger mela; the akharas come in procession for the royal baths"],
            ["**Maha Kumbh** (formerly called Purna Kumbh)", "Every 12 years", "The largest form; the last was in 2025"],
          ],
        },
        {
          type: "p",
          text: "The Uttar Pradesh government renamed the six-yearly Ardh Kumbh as \"Kumbh\" and the twelve-yearly Kumbh as \"Maha Kumbh\" in 2017–18, so older articles use the older names.",
        },
        {
          type: "ul",
          items: [
            "**Maha Kumbh 2025** ran from 13 January to 26 February 2025 over more than 4,000 hectares in 25 sectors with about 30 pontoon bridges. The district's official claim was about 66 crore bathers.",
            "**Magh Mela 2026** ran from 3 January to 15 February 2026 on about 800 hectares in seven sectors. The official claim was more than 22 crore bathers over the season, the most on Mauni Amavasya.",
            "**Magh Mela 2027:** the dates and the layout come from the Mela administration's notice. See the [Mela calendar](/calendar) and [snan dates](/snan-dates) for the current status.",
          ],
        },
        {
          type: "p",
          text: "How the tent city works, sector by sector, is explained in [Mela City](/discover/mela-city). The month-long vow is explained in [Kalpvas](/discover/kalpvas), and the orders of ascetics in [Akharas](/discover/akharas).",
        },
      ],
    },
    {
      id: "snan",
      heading: "Bathing at the Sangam (Sangam snan)",
      blocks: [
        {
          type: "p",
          text: "The bath at the confluence is the heart of every visit. Pilgrims believe a dip here, especially in Magh and on the great snan days, washes away sins and brings merit to the bather and their ancestors. Most bathe three times, offer water to the sun with folded hands (arghya), and carry a little river water home in a sealed bottle.",
        },
        {
          type: "ol",
          items: [
            "**Pick the time.** Tradition favours the early hours before sunrise (Brahma muhurta) or sunrise itself. In practice, on ordinary days any time in daylight is fine; on snan days the crowd is heaviest from before dawn until late morning.",
            "**Reach the ghat.** On foot from where vehicles stop, or by boat from Kila Ghat, Saraswati Ghat or the Daraganj ghats to the bathing platforms at the meeting point.",
            "**Bathe only inside the barricades.** The water marked out with bamboo, ropes and nets is the safe area. Past it the riverbed drops away suddenly, and the current is strong.",
            "**Change and keep your things safe.** Changing enclosures for women are set up on the ghats during the Mela. Keep phone, money and footwear with a companion who stays on the bank.",
            "**Offerings.** Flowers and lamps are offered at the water's edge. Please don't put plastic or polythene in the river; the Mela is a no-plastic area.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Cold water in January",
          text: "Night and early-morning temperatures in Prayagraj in January can fall to a few degrees above zero, and the water is cold. Older people and anyone with heart or blood-pressure problems should bathe briefly, dry and dress at once, and drink something warm. If someone feels faint or breathless, call **112** or go to the nearest medical camp.",
        },
        {
          type: "p",
          text: "The six great bathing days and what each means are on the [Snan Parva Calendar](/snan-dates).",
        },
      ],
    },
    {
      id: "boats",
      heading: "Boats to the meeting point",
      blocks: [
        {
          type: "p",
          text: "You do not need a boat to bathe: during the Mela the bathing ghats run for kilometres along the Ganga bank and the dip there is the same Sangam snan. But many pilgrims like to go out to the exact point where the rivers meet, where priests and boatmen keep wooden platforms in mid-river and the water is shallow enough to stand in.",
        },
        {
          type: "ul",
          items: [
            "Boats leave mainly from **Kila Ghat** (below the fort), **Saraswati Ghat** (on the Yamuna, west of the fort) and the ghats on the Daraganj side.",
            "**Fares** are fixed by the Mela administration for each season and a rate list is put up at the ghats. Ask to see it, agree the fare for the whole party and the return trip before you sit down, and don't pay in advance to touts away from the ghat.",
            "**Wear the life jacket.** Police make life jackets compulsory and limit how many people each boat can carry. Don't board an overloaded boat, however late you are.",
            "From about October to March flocks of migratory gulls winter on the river, and boatmen sell grain to feed them. Many visitors enjoy this; please don't throw packaged snacks or plastic.",
          ],
        },
      ],
    },
    {
      id: "rituals",
      heading: "Rituals performed at the Sangam",
      blocks: [
        {
          type: "p",
          text: "Besides the bath, families come to the confluence for rites that tradition holds are especially fruitful here. The **Prayagwal** priests, who keep family registers going back generations, perform most of them; agree the dakshina before you start.",
        },
        {
          type: "table",
          caption: "Common rituals at the Sangam",
          head: ["Ritual", "What it is"],
          rows: [
            ["**Pind daan and shraddha**", "Offerings of rice balls and water for the ancestors, done on the bank or a boat platform"],
            ["**Mundan**", "Head-shaving, either a child's first haircut or a vow fulfilled, done at the ghats before the bath"],
            ["**Veni daan**", "A married woman offers a small lock of her braid to the river with her husband, praying for a long married life; tradition links it to the deity Veni Madhav"],
            ["**Deep daan and aarti**", "Floating leaf-cup lamps at dusk; evening aarti is held at the ghats during the Mela and at Saraswati Ghat"],
            ["**Daan**", "Gifts of food, blankets, sesame and money to the needy and to priests, especially on snan days"],
            ["**Kalpvas**", "A month of austerity in a tent by the river: one meal, three baths, prayer and katha. See [Kalpvas](/discover/kalpvas)"],
          ],
        },
        {
          type: "p",
          text: "More on each rite: [Rituals and Practices](/interests/rituals-practices) and [Living Rituals](/experiences).",
        },
      ],
    },
    {
      id: "best-time",
      heading: "Best time to visit",
      blocks: [
        {
          type: "ul",
          items: [
            "**For the Mela:** January and February, during the Magh Mela. The snan days are the most moving and the most crowded; ordinary weekdays in between are much calmer for families and older people.",
            "**For a quiet visit:** October–November and March, when the weather is pleasant and the gulls are on the river.",
            "**Monsoon (July–September):** the rivers are high and fast, the ghats shrink and boats may be stopped. Bade Hanuman Mandir often goes under water in this season.",
            "**Summer (April–June):** very hot by mid-morning. Go at sunrise and leave by 9 am.",
          ],
        },
      ],
    },
    {
      id: "nearby",
      heading: "Temples and sights near the Sangam",
      blocks: [
        {
          type: "p",
          text: "Most pilgrims combine the bath with a short round of the temples near the confluence. Distances below are walking or road distances worked out on OpenStreetMap and are approximate.",
        },
        {
          type: "table",
          caption: "Places near the Triveni Sangam",
          head: ["Place", "What it is", "Distance"],
          rows: [
            ["[Bade Hanuman Mandir](/places/bade-hanuman-mandir)", "The reclining Hanuman, visited straight after the dip", "At the road end"],
            ["[Akshayvat and Patalpuri](/places/akshayvat-patalpuri)", "The undying banyan and underground temple inside the fort; entry as allowed by the army", "Under 1 km"],
            ["[Shankar Viman Mandapam](/places/shankar-viman-mandapam)", "A 130-foot, three-storey South Indian style temple", "Under 1 km"],
            ["[Saraswati Ghat](/places/saraswati-ghat)", "Stepped ghat on the Yamuna, boats and evening aarti", "About 1.5 km"],
            ["[Alopi Devi Mandir](/places/alopi-devi-mandir)", "The Shakti temple where a cradle is worshipped instead of an idol", "About 2.5 km"],
            ["[Nagvasuki Mandir](/places/nagvasuki-mandir)", "The serpent king's temple on the Ganga at Daraganj", "About 3 km"],
            ["[Mankameshwar Mandir](/places/mankameshwar-mandir)", "Shiva temple on the Yamuna", "About 2.5 km"],
          ],
        },
        {
          type: "p",
          text: "All of them are pinned on the [Mela Atlas](/map).",
        },
      ],
    },
    {
      id: "tips",
      heading: "Practical tips for the Sangam",
      blocks: [
        {
          type: "checklist",
          items: [
            "Fix a meeting point with your group before you reach the ghat, and write your phone number on a slip for children and older people",
            "Carry a towel, a change of clothes and a plastic-free bag for wet clothes",
            "Leave valuables at your stay; keep a little cash in small notes",
            "Wear footwear you can slip off, and keep it with a companion",
            "Save your camp's location on the [Mela Atlas](/map) if you are staying in the Mela",
            "Follow police directions on snan days: routes are one-way and change through the day",
            "Lost someone? Go to the nearest lost-and-found (khoya-paya) centre or police post; see [Safety Desk](/help)",
            "Read the [Mela Etiquette & Packing](/guides/guidelines) list before you travel",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Where exactly do the Ganga and Yamuna meet in Prayagraj?",
      a: "On the sandbanks just east of the fort, below the Daraganj bank. The Yamuna flows past the fort from the west and joins the Ganga there. The exact meeting point shifts a little every year with the floods.",
    },
    {
      q: "Why can't you see the Saraswati at the Sangam?",
      a: "By tradition the Saraswati flows underground and joins the other two rivers unseen from below. What you can see is where the Ganga and the Yamuna meet.",
    },
    {
      q: "How do I reach the Sangam from Prayagraj Junction?",
      a: "It is about 6.5 km by road. Take an auto-rickshaw, e-rickshaw or taxi towards Kila Ghat or Bade Hanuman Mandir; vehicles stop on the city side and you walk the last stretch. During the Mela, follow the police diversions. See the map and written directions on this page.",
    },
    {
      q: "Which is the nearest railway station to the Sangam?",
      a: "Prayagraj Sangam station in Daraganj is the closest, about 1.4 km on foot to the road end near Bade Hanuman. Prayagraj Junction, where most long-distance trains stop, is about 6.5 km by road.",
    },
    {
      q: "Do I need a boat to bathe at the Sangam?",
      a: "No. During the Mela you can bathe at the ghats along the Ganga bank, and the dip there counts as the Sangam snan. A boat takes you to the exact meeting point in mid-river.",
    },
    {
      q: "How much is the boat fare at the Sangam?",
      a: "Fares are fixed each season by the Mela administration and a rate list is shown at the ghats. Ask to see it and agree the fare, including the return, before boarding.",
    },
    {
      q: "What is the best time for Sangam snan?",
      a: "Tradition favours the hours before sunrise and sunrise itself. On snan days these are also the most crowded hours; on ordinary days any time in daylight is fine.",
    },
    {
      q: "Is it safe to bathe at the Sangam in January?",
      a: "Yes, inside the barricaded bathing areas, which are watched by the water police and divers during the Mela. The water is cold, so keep the dip short, dry off quickly and don't go beyond the barricades.",
    },
    {
      q: "What is the difference between the Magh Mela and the Kumbh?",
      a: "They are the same gathering at the same place. The Magh Mela is held every year; every six years it becomes the Kumbh and every twelve years the Maha Kumbh, which are much larger.",
    },
    {
      q: "When is the Sangam Mela (Magh Mela) 2027?",
      a: "In January–February 2027, from around Paush Purnima or Makar Sankranti to Maha Shivratri. The exact dates come from the Mela administration; see the Mela calendar and snan dates on this site.",
    },
    {
      q: "Is there an entry fee for the Sangam?",
      a: "No. Entry to the Sangam and the Mela area and bathing are free. You pay only for boats, stays, food and what you buy.",
    },
    {
      q: "Can I do pind daan or mundan at the Sangam?",
      a: "Yes. Both are commonly done at the Sangam ghats with the help of Prayagwal priests. Agree the dakshina before the ritual begins.",
    },
  ],
  directions: [
    {
      id: "prayagraj-junction",
      time: "20–40 minutes by auto or taxi",
      steps: [
        "Leave the station by the **city side (Leader Road)** exit, where autos and e-rickshaws wait. Ask for **Sangam, Kila Ghat or Bade Hanuman**.",
        "The route runs east through the old city on **Leader Road and Hewett Road**, then along the **Grand Trunk (GT) Road** past Alopibagh.",
        "Turn south across the **Parade Ground** onto **Triveni Road** and continue to **Kila Ghat Road** beside the fort.",
        "Vehicles stop near **Bade Hanuman Mandir**. Walk down onto the sands to the bathing ghats, or to Kila Ghat for a boat.",
      ],
    },
    {
      id: "civil-lines-bus-station",
      time: "15–30 minutes by auto",
      steps: [
        "From the Civil Lines bus station take an auto or e-rickshaw towards **Sangam / Bade Hanuman**.",
        "The route follows **MG Marg** east, then crosses the **Parade Ground** to **Triveni Road** and **Kila Ghat Road**.",
        "Get down where vehicles are stopped and walk to the ghats.",
      ],
    },
    {
      id: "prayagraj-sangam-station",
      time: "About 20 minutes on foot",
      steps: [
        "Prayagraj Sangam station is the closest station. Leave towards the **Daraganj** side.",
        "Walk south through Daraganj towards **Bade Hanuman Mandir**; follow the crowd and the signs for the Sangam.",
        "From the temple, walk down onto the sands to the bathing ghats.",
      ],
    },
    {
      id: "naini-junction",
      time: "30–45 minutes by taxi",
      steps: [
        "Naini is south of the Yamuna. Take a taxi or auto north across the Yamuna by the **New Yamuna bridge**.",
        "Continue into the city and east to the fort area, **Triveni Road** and **Kila Ghat Road**.",
        "During the Mela, the arail-side (south bank) camps have their own ghats; ask the police which bank you need.",
      ],
    },
    {
      id: "prayagraj-airport",
      time: "45–75 minutes by taxi",
      steps: [
        "From Prayagraj Airport at Bamrauli take a pre-paid or app taxi east along the **Grand Trunk (GT) Road** into the city.",
        "Cross the **Chaufatka railway flyover** and stay on the GT Road through Alopibagh.",
        "Turn south across the **Parade Ground** to **Triveni Road** and **Kila Ghat Road**, and walk the last stretch.",
      ],
    },
  ],
};
