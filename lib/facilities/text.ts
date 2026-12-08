/** Facility finder texts (English + Hindi). `{km}` stays as written. */
import { melaEdition } from "../content/edition.ts";
import type { AccessNeed } from "./query.ts";

export type FinderStrings = {
  heading: string;
  intro: string;
  all: string;
  needs: Record<AccessNeed, string>;
  nearMe: string;
  finding: string;
  locationDenied: string;
  locationFailed: string;
  sortedNearest: string;
  directions: string;
  showOnMap: string;
  sector: string;
  call: string;
  none: string;
  emptyTitle: string;
  emptyBody: string;
  emptyWhatToDo: string;
  emptyLinks: { label: string; href: string }[];
  kmUnder1: string;
  kmAbout: string;
};


const y = melaEdition.year;

export const finderText: Record<"en" | "hi", FinderStrings> = {
  en: {
    heading: "Find the nearest",
    intro: "Lost-and-found centres, police posts, medical camps, drinking water, toilets, changing rooms, parking and bridges, from the official Mela layout.",
    all: "All",
    needs: { wheelchair: "Wheelchair access", women: "For women", baby: "Baby care" },
    nearMe: "Show the nearest to me",
    finding: "Finding your location…",
    locationDenied: "Location permission was refused. You can allow it in your browser settings and try again.",
    locationFailed: "Your location could not be found. Try again in the open.",
    sortedNearest: "Nearest first (straight-line distance). Your location stays on your phone.",
    directions: "Directions",
    showOnMap: "Show on map",
    sector: "Sector",
    call: "Call",
    none: "Nothing matches these filters. Switch one off.",
    emptyTitle: `Toilets, water, medical camps and help points: waiting for the ${y} layout`,
    emptyBody: `The Mela administration publishes where everything is in the ${y} Mela only shortly before it opens. We will add it here and on the Mela Atlas from that official layout, with the date we checked it. We don't copy facility lists from other websites.`,
    emptyWhatToDo: "Until then:",
    emptyLinks: [
      { label: "Who to call, where to report", href: "/help#who-to-call" },
      { label: "Someone is lost?", href: "/help/lost" },
      { label: "Mela Atlas", href: "/map" },
    ],
    kmUnder1: "under 1 km",
    kmAbout: "about {km} km",
  },
  hi: {
    heading: "सबसे नज़दीकी खोजें",
    intro: "खोया-पाया केंद्र, पुलिस चौकियाँ, चिकित्सा शिविर, पीने का पानी, शौचालय, कपड़े बदलने के कक्ष, पार्किंग और पुल, आधिकारिक मेला नक्शे से।",
    all: "सभी",
    needs: { wheelchair: "व्हीलचेयर से पहुँच", women: "महिलाओं के लिए", baby: "शिशु देखभाल" },
    nearMe: "मेरे सबसे पास वाले दिखाएँ",
    finding: "आपकी जगह ढूँढी जा रही है…",
    locationDenied: "जगह की अनुमति नहीं दी गई। ब्राउज़र की सेटिंग में अनुमति देकर फिर कोशिश करें।",
    locationFailed: "आपकी जगह नहीं मिल सकी। खुली जगह में जाकर फिर कोशिश करें।",
    sortedNearest: "सबसे पास वाले पहले (सीधी दूरी)। आपकी जगह आपके फ़ोन पर ही रहती है।",
    directions: "रास्ता",
    showOnMap: "नक्शे पर दिखाएँ",
    sector: "सेक्टर",
    call: "फ़ोन करें",
    none: "इन फ़िल्टर से कुछ नहीं मिला। कोई एक हटाएँ।",
    emptyTitle: `शौचालय, पानी, चिकित्सा शिविर और सहायता केंद्र: ${y} के नक्शे का इंतज़ार`,
    emptyBody: `मेला प्रशासन ${y} के मेले में सब कुछ कहाँ है, यह मेला शुरू होने से कुछ ही पहले प्रकाशित करता है। हम उसे इसी आधिकारिक नक्शे से, जाँच की तारीख़ के साथ, यहाँ और मेला नक्शे पर जोड़ेंगे। हम दूसरी वेबसाइटों से सूचियाँ नहीं लेते।`,
    emptyWhatToDo: "तब तक:",
    emptyLinks: [
      { label: "किसे फ़ोन करें, कहाँ शिकायत करें", href: "/help#who-to-call" },
      { label: "कोई खो गया?", href: "/help/lost" },
      { label: "मेला मानचित्र", href: "/map" },
    ],
    kmUnder1: "1 किमी से कम",
    kmAbout: "लगभग {km} किमी",
  },
};
