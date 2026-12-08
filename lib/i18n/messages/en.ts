/**
 * English UI text: the source for every translation in this folder.
 *
 * Rules for translators (also checked by `pnpm check:i18n`):
 * - Keep every key. Never translate keys, `{placeholders}` or URLs.
 * - Keep `{placeholders}` exactly as written (e.g. `{year}`, `{labels}`, `{language}`).
 * - Proper names can stay recognisable: Magh Mela, Prayagraj, Triveni Sangam, Ganga, Yamuna,
 *   Saraswati, Kalpvas, Akhara, Snan Parva. Write them in the target script.
 * - Plain, respectful language for pilgrims of every age. No HTML.
 *
 * Long-form guide, place and snan-day pages are not in here yet: they are English only and
 * show `notice.untranslated` in other languages (docs/known-gaps.md G-25).
 */
export const en = {
  meta: {
    siteName: "Magh Mela Prayagraj",
    defaultTitle: "Discover Magh Mela — Prayagraj",
    description:
      "Discover Magh Mela at Triveni Sangam, Prayagraj: its places, people, traditions, stories and experiences, with a practical guide to planning your visit.",
    homeTitle: "Magh Mela {year} Prayagraj: Snan Dates, Places & Visitor Guide",
    homeDescription:
      "Plan your Magh Mela {year} visit to Triveni Sangam, Prayagraj: main snan dates, Kalpvas, places to visit, how to reach, safety tips and emergency help.",
    shareAlt: "Magh Mela — The living gathering at Prayagraj",
  },

  /** Section names (our own voice, see lib/content/sections.ts). `short` fits a bottom tab: ≤ 10 characters if possible. */
  sections: {
    discover: { label: "Discover", short: "Discover" },
    places: { label: "Sacred Sites", short: "Sites" },
    people: { label: "People", short: "People" },
    stories: { label: "Chronicles", short: "Chronicles" },
    experiences: { label: "Living Rituals", short: "Rituals" },
    kalpvas: { label: "The Kalpvas Vow", short: "Kalpvas" },
    snan: { label: "Snan Parva Calendar", short: "Snan Parva" },
    map: { label: "Mela Atlas", short: "Atlas" },
    reach: { label: "Journey to Prayagraj", short: "Journey" },
    etiquette: { label: "Mela Etiquette & Packing", short: "Etiquette" },
    handbook: { label: "Pilgrim’s Handbook", short: "Handbook" },
    safety: { label: "Safety Desk", short: "Safety" },
    stay: { label: "Camps & Stays", short: "Stays" },
    essentials: { label: "On-Ground Essentials", short: "Essentials" },
  },

  chrome: {
    skipToContent: "Skip to content",
    homeLink: "Magh Mela Prayagraj — home",
    mainNav: "Main",
    search: "Search",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    mainMenu: "Main menu",
    mobileNav: "Mobile",
    exploreMela: "Explore the Mela",
    worldsOfMela: "Worlds of the Mela",
    exploreByInterest: "Explore by interest",
    quickLinks: "Quick links",
    /** Bottom-tab label for the home page (≤ 10 characters). */
    home: "Home",
    signIn: "Sign In",
    snanPill: "Snan Parva {year}",
    /** Header light/dark switch: a toggle button, so name the dark state (pressed = dark). */
    darkTheme: "Dark theme",
  },

  language: {
    button: "Language: {language}. Change language",
    title: "Choose your language",
    intro: "The menus and the home page are in every language. Some guide pages are still in English.",
    close: "Close",
    current: "Current language",
  },

  footer: {
    mission:
      "A considered companion to Magh Mela at Triveni Sangam: its sacred sites, living traditions and the people who keep them, written for every pilgrim who makes the journey.",
    colMela: "The Mela",
    colPlan: "Plan your yatra",
    colTrust: "Trust & privacy",
    privacy: "Privacy Notice",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    grievance: "Your rights & grievances",
    cookiePreferences: "Cookie preferences",
    disclaimer: "An independent pilgrim’s companion. Official notices come only from the Mela administration.",
  },

  notice: {
    untranslated: "This page is not available in {language} yet, so it is shown in English.",
    reviewPending: "This {language} translation was made with machine help and is waiting for review by a native speaker.",
    legalUntranslated:
      "This legal notice is available in English and Hindi only for now. The English version below is the one that applies.",
  },

  notFound: {
    metaTitle: "Page not found",
    eyebrow: "Page not found",
    title: "This page isn’t here yet",
    body: "We are still building parts of this guide. Start from the home page to explore the Mela.",
    back: "Back to home",
  },

  /** Offline mode (WP-01): banner, offline page, "Save map for offline". `{date}`, `{size}`, `{percent}` stay as written. */
  offline: {
    banner: "You're offline. Showing what's saved on this phone.",
    bannerSaved: "You're offline. This page was saved on {date}.",
    pageTitle: "You're offline",
    pageBody: "This page isn't saved on your phone yet. These pages work without signal:",
    mapTitle: "Use the map without signal",
    mapBody: "Save the Mela map on this phone ({size}). Do it on Wi-Fi or good signal, before a snan day.",
    mapSave: "Save map for offline",
    mapSaving: "Saving map… {percent}%",
    mapSaved: "Map saved on this phone",
    mapRemove: "Remove saved map",
    mapRetry: "Some parts didn't download. Tap to try again with better signal.",
  },

  consent: {
    bannerTitle: "Your cookie choices",
    bannerBody:
      "We'd like to use optional cookies for: {labels}. They stay off unless you allow them. You can change your choice at any time in Cookie preferences.",
    rejectAll: "Reject all",
    acceptAll: "Accept all",
    customize: "Customize",
    closeReject: "Close and reject optional cookies",
    prefsTitle: "Cookie preferences",
    prefsIntro:
      "Choose which optional cookies we may use. Strictly necessary cookies are always on because the website needs them.",
    noOptional:
      "This website doesn't use any optional cookies at the moment, so there is nothing to switch on or off. If we ever add some, we will ask you first.",
    alwaysOn: "Always on",
    save: "Save my choices",
    close: "Close",
    policyLink: "Read the Cookie Policy",
    savedAt: "Your choice was saved on {when}.",
  },

  home: {
    hero: {
      eyebrow: "The living gathering at Prayagraj",
      title: "Discover Magh Mela",
      subtitle: "An extraordinary confluence of faith, tradition, people and a temporary living city.",
      searchLabel: "Search Magh Mela",
      searchPlaceholder: "Search places, traditions, experiences, people…",
      carouselLabel: "Magh Mela highlights",
      previous: "Previous slide",
      next: "Next slide",
      pause: "Pause slideshow",
      play: "Play slideshow",
      slideOf: "Slide {n} of {total}",
      slides: [
        {
          alt: "A sadhu in a saffron shawl looks across the Sangam at sunrise, with boats and crowds on the ghats.",
          location: "Triveni Sangam, Prayagraj",
        },
        { alt: "The Mela City at dusk, rows of lit tents stretching to the horizon.", location: "Mela City, Prayagraj" },
        { alt: "White and red Kalpvasi tents glowing in the evening.", location: "Kalpvasi camps" },
        { alt: "Sadhus in saffron turbans gathered at an Akhara camp.", location: "Akhara camps" },
        { alt: "Saffron flags flying over the tent city at dusk.", location: "The tent city at dusk" },
      ],
    },
    quickAccessLabel: "Quick access",
    /** Same order as `quickAccess` in lib/content/home.ts. */
    quickAccess: [
      "Explore the Mela",
      "Meet People",
      "Discover Traditions",
      "Read Stories",
      "Witness the Rituals",
      "Prepare Your Yatra",
    ],
    worlds: {
      eyebrow: "Explore Magh Mela",
      title: "The many worlds of Magh Mela",
      body: "From the sacred Sangam to the vibrant Mela City, explore the places, people, practices and living traditions that make it unique.",
      cta: "Explore the Mela",
      /** Same order as `worlds` in lib/content/home.ts. */
      items: [
        {
          title: "Triveni Sangam",
          description: "The sacred confluence of Ganga, Yamuna and Saraswati",
          alt: "Aerial view of the Sangam with crowds along the river banks at dusk.",
        },
        {
          title: "Kalpvas",
          description: "A traditional vow of spiritual living by the Sangam",
          alt: "Kalpvasi tents lit up in the evening.",
        },
        {
          title: "Akharas",
          description: "Spiritual orders, traditions and a living lineage",
          alt: "Sadhus of an Akhara in saffron turbans.",
        },
        {
          title: "Mela City",
          description: "The extraordinary temporary city at Prayagraj",
          alt: "The Mela City at night seen from above.",
        },
      ],
    },
    interests: {
      titleStart: "Explore by",
      titleEnd: "Interest",
      /** Same order as `interests` in lib/content/home.ts. */
      items: [
        "Spiritual Journeys",
        "Rituals & Practices",
        "Culture & Arts",
        "People & Communities",
        "The Mela City",
        "Sacred Geography",
      ],
    },
    /** "A day at the Mela" scroll story. Same order as `dayAtTheMela.moments` in lib/content/home.ts. */
    day: {
      eyebrow: "A day at the Mela",
      title: "From the first dip to the last lamp",
      intro: "Scroll through one winter day on the sands of the Sangam.",
      moments: [
        {
          time: "Before sunrise",
          title: "The first dip",
          body: "Pilgrims walk through the cold mist to bathe at the Sangam and offer water to the rising sun.",
        },
        {
          time: "Morning",
          title: "Boats among the gulls",
          body: "Boatmen row families out to the confluence while winter gulls circle over the water.",
        },
        {
          time: "Midday",
          title: "Katha in the camps",
          body: "Saints and teachers give discourses in the tents. Kalpvasis listen, chant and keep their vows.",
        },
        {
          time: "Sunset",
          title: "Across the pontoon bridges",
          body: "Crowds cross the floating bridges between the sectors as the sun sinks into the haze.",
        },
        {
          time: "Evening",
          title: "Aarti and floating lamps",
          body: "Lamps are raised at the ghats and leaf-cup diyas drift on the river as the tent city lights up.",
        },
      ],
    },
    /** Countdown band under the quick-access strip. The eyebrow and "Days" reuse `calendar`. */
    countdown: {
      title: "The Sangam is calling",
      before: "Until the Mela opens at Triveni Sangam on {date}.",
      live: "Day {day} of {total} at Triveni Sangam.",
      nextSnan: "Next snan day: {name}, {date}.",
      todaySnan: "Today is {name}.",
      ended: "Magh Mela {year} has ended. The next dates appear here once the official notice is out.",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      remaining: "{days} days, {hours} hours and {minutes} minutes to go.",
      pause: "Pause countdown",
      resume: "Resume countdown",
      pathLabel: "The six main snan days",
      provisional: "Snan dates are provisional (Hindu panchang) until the official Mela notice.",
      /** Same order as SNAN_SLUGS in lib/content/edition.ts. */
      snanNames: [
        "Makar Sankranti",
        "Paush Purnima",
        "Mauni Amavasya",
        "Basant Panchami",
        "Maghi Purnima",
        "Maha Shivratri",
      ],
    },
    highlightsLabel: "Highlights",
    story: {
      eyebrow: "Featured story",
      title: "People of the Mela",
      excerpt: "Meet the saints, Kalpvasis, volunteers, craftspeople and pilgrims who keep this living tradition alive.",
      alt: "Portrait of an elderly sadhu with a long white beard and tilak.",
      read: "Read the story",
      watch: "Watch Story ({duration})",
    },
    calendar: {
      eyebrow: "Magh Mela {year}",
      tba: "Dates to be announced",
      tbaNote: "We publish the dates and bathing days once the official Mela notice is out.",
      days: "Days",
      events: "Events & Discourses",
      schedule: "Mela Schedule",
      viewFull: "View Full Calendar",
    },
    map: {
      title: "Explore the Mela City",
      body: "Sangam, ghats, temples and stations. See where you are and save your camp.",
      cta: "Open the {atlas}",
      alt: "Aerial view of the Mela City along the river, with pontoon bridges.",
    },
    plan: {
      title: "Prepare Your Yatra",
      body: "Considered, practical counsel for a safe and meaningful pilgrimage.",
      cta: "Open the {handbook}",
      /** Same order as `planVisit.items` in lib/content/home.ts. */
      items: [
        { title: "Camps & Stays", body: "Kalpvasi tents, camps and stays nearby" },
        { title: "Journey to Prayagraj", body: "Rail, air and road, and snan-day routes" },
        { title: "On-Ground Essentials", body: "Medical aid, water and help points" },
        { title: "Mela Etiquette", body: "Customs to honour and what to carry" },
      ],
    },
    closing: {
      title: "Experience. Understand. Participate.",
      body: "Be part of one of the world's most remarkable living gatherings.",
      cta: "Begin your yatra",
    },
  },
};

/** The shape every language must match. Arrays keep their length (checked by `pnpm check:i18n`). */
export type Messages = typeof en;
