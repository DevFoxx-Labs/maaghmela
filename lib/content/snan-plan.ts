/**
 * Snan-day crowd and safety plan (implementation plan WP-06; problems E01–E03, E08, E10–E11,
 * A12, H04–H05, B05, B15, I15, I18). Five sections on every snan page, English + Hindi:
 * ghats, traffic, getting back, cold and water, elderly and wheelchair users.
 *
 * Each section has two parts:
 * 1. OFFICIAL: what the Mela administration / police announce for that day (open ghats,
 *    no-vehicle zones, diversions, parking, return routes, water police points, accessible
 *    routes). A `Sourced` fact with `items`. Until the plan is published it says
 *    "Not yet announced" — never guessed, never copied from a private site.
 * 2. GENERAL advice that is true on any snan day. No times, numbers, fares or crowd claims of
 *    our own: never a "safe time to bathe" or "less crowded now" (solution-plan §6).
 *
 * Fill the official part per day: set `items` (EN + HI), `status: "official"`, `source` (the
 * notice) and `checkedOn`. `pnpm check:safety` checks the rules. Day-of changes go on /updates.
 */
import { melaEdition, SNAN_SLUGS, type SnanSlug } from "./edition.ts";
import type { Sourced } from "./sourced.ts";

export type Bi = { en: string; hi: string };
export type PlanKey = "ghats" | "traffic" | "return" | "water" | "access";
export const PLAN_KEYS: readonly PlanKey[] = ["ghats", "traffic", "return", "water", "access"];

/** The official arrangements for one section of one snan day. Empty until announced. */
export type OfficialPlan = { items: Bi[] } & Sourced;
export type SnanDayPlan = Record<PlanKey, OfficialPlan>;

const notYet = (): OfficialPlan => ({ items: [], status: "unpublished", source: null, checkedOn: null, validUntil: melaEdition.endDate });

/** Per snan day. All "not yet announced" until the official 2027 snan-day plans are out (owner-todo). */
export const snanDayPlans: Record<SnanSlug, SnanDayPlan> = Object.fromEntries(
  SNAN_SLUGS.map((slug) => [slug, { ghats: notYet(), traffic: notYet(), return: notYet(), water: notYet(), access: notYet() }]),
) as Record<SnanSlug, SnanDayPlan>;

/** Section headings, intros and general advice. Text uses **bold** and [label](/path) only. */
export const PLAN_TEXT: Record<PlanKey, { heading: Bi; intro: Bi; advice: Bi[] }> = {
  ghats: {
    heading: { en: "Which ghats are open", hi: "कौन-से घाट खुले हैं" },
    intro: {
      en: "On the big snan days the police open and close bathing ghats and routes as the crowd builds.",
      hi: "बड़े स्नान के दिनों में भीड़ बढ़ने पर पुलिस घाट और रास्ते खोलती-बंद करती है।",
    },
    advice: [
      {
        en: "**Bathe at the ghat the police send you to.** When a ghat is full it is closed and you are directed to another one; don't push towards the Sangam nose.",
        hi: "**पुलिस जिस घाट पर भेजे, वहीं स्नान करें।** घाट भर जाने पर उसे बंद करके दूसरे घाट की ओर भेजा जाता है; संगम नोज़ की ओर धक्का-मुक्की न करें।",
      },
      {
        en: "Note the name or number of your ghat and the nearest landmark, so your group can find you again.",
        hi: "अपने घाट का नाम या नंबर और पास की कोई पहचान याद रखें, ताकि आपका समूह आपको फिर ढूँढ सके।",
      },
      {
        en: "Closures announced during the day are on [Official updates](/updates).",
        hi: "दिन में घोषित बंद रास्ते और घाट [आधिकारिक सूचनाएँ](/updates) पर हैं।",
      },
    ],
  },
  traffic: {
    heading: { en: "Traffic and vehicle rules", hi: "ट्रैफ़िक और वाहन के नियम" },
    intro: {
      en: "Around the main snan days vehicles are usually stopped well before the Mela area, and some roads in the city are diverted.",
      hi: "मुख्य स्नान के आसपास वाहन प्रायः मेला क्षेत्र से काफ़ी पहले रोक दिए जाते हैं, और शहर की कुछ सड़कों पर डायवर्ज़न होता है।",
    },
    advice: [
      {
        en: "**Expect to walk a long way** from the parking or drop-off point. Wear shoes you can walk in and carry little.",
        hi: "पार्किंग या उतरने की जगह से **काफ़ी पैदल चलने के लिए तैयार रहें।** चलने लायक जूते पहनें और कम सामान रखें।",
      },
      {
        en: "Use only the official parking areas and follow police barricades and one-way routes, even if a shortcut looks empty.",
        hi: "केवल आधिकारिक पार्किंग का उपयोग करें और पुलिस के बैरिकेड व एकतरफ़ा रास्तों का पालन करें, चाहे कोई छोटा रास्ता खाली दिखे।",
      },
      {
        en: "Residents: road closures and diversions announced for the city are on [Official updates](/updates).",
        hi: "शहरवासी: शहर के लिए घोषित सड़क बंद और डायवर्ज़न [आधिकारिक सूचनाएँ](/updates) पर हैं।",
      },
    ],
  },
  return: {
    heading: { en: "Getting back", hi: "वापसी" },
    intro: {
      en: "The crowd leaving after the dip is often harder than the crowd arriving. Plan the way back before you bathe.",
      hi: "स्नान के बाद लौटती भीड़ अक्सर आती भीड़ से ज़्यादा कठिन होती है। स्नान से पहले ही वापसी की योजना बना लें।",
    },
    advice: [
      {
        en: "**Agree on a meeting point and a time** before you go into the water. Put a [family card](/family-card) in every child's and elder's pocket.",
        hi: "पानी में जाने से पहले **मिलने की जगह और समय तय कर लें।** हर बच्चे और बुज़ुर्ग की जेब में [परिवार कार्ड](/family-card) रखें।",
      },
      {
        en: "Don't rush to the station with the crowd. Check your train's running status with **139** (Rail Madad) before you set off; special trains are announced by the railways.",
        hi: "भीड़ के साथ स्टेशन की ओर न भागें। निकलने से पहले **139** (रेल मदद) से ट्रेन की स्थिति जाँच लें; स्पेशल ट्रेनें रेलवे घोषित करता है।",
      },
      {
        en: "Keep your phone charged and some cash with you. If someone gets separated, see [Someone is lost?](/help/lost).",
        hi: "फ़ोन चार्ज रखें और कुछ नकद साथ रखें। कोई बिछड़ जाए तो [कोई खो गया?](/help/lost) देखें।",
      },
    ],
  },
  water: {
    heading: { en: "Cold and water safety", hi: "ठंड और पानी में सुरक्षा" },
    intro: {
      en: "The river is cold and its current is strong in January and February. Most accidents happen to people who go too deep or bathe alone.",
      hi: "जनवरी-फ़रवरी में नदी ठंडी और उसका बहाव तेज़ होता है। ज़्यादातर हादसे गहरे पानी में जाने या अकेले स्नान करने से होते हैं।",
    },
    advice: [
      {
        en: "**Never bathe alone.** Stay inside the barricades, hold the ropes or chains, and keep children's hands held.",
        hi: "**कभी अकेले स्नान न करें।** बैरिकेड के अंदर रहें, रस्सी या ज़ंजीर पकड़ें और बच्चों का हाथ थामे रखें।",
      },
      {
        en: "Don't go into deep water, even if you can swim. Follow the water police, divers and boat police.",
        hi: "तैरना आता हो तब भी गहरे पानी में न जाएँ। जल पुलिस, गोताखोरों और नाव पुलिस का कहना मानें।",
      },
      {
        en: "Keep the dip short. **Dry off and put on warm clothes at once**: cold water is hard on the heart, especially for elders and people with heart, blood-pressure or breathing problems.",
        hi: "डुबकी छोटी रखें। **तुरंत शरीर पोंछकर गर्म कपड़े पहनें:** ठंडा पानी दिल पर भारी पड़ता है, ख़ासकर बुज़ुर्गों और दिल, रक्तचाप या साँस के रोगियों के लिए।",
      },
      {
        en: "In fog, keep your group close and carry a torch. Cold-wave alerts announced by officials are on [Official updates](/updates).",
        hi: "कोहरे में समूह को पास रखें और टॉर्च साथ रखें। अधिकारियों की शीतलहर चेतावनियाँ [आधिकारिक सूचनाएँ](/updates) पर हैं।",
      },
    ],
  },
  access: {
    heading: { en: "For elderly and wheelchair users", hi: "बुज़ुर्गों और व्हीलचेयर उपयोगकर्ताओं के लिए" },
    intro: {
      en: "Long walks, sand, slopes and pontoon bridges make a snan day hard for elders and wheelchair users. Plan with your group.",
      hi: "लंबा पैदल रास्ता, रेत, ढलान और पांटून पुल बुज़ुर्गों और व्हीलचेयर उपयोगकर्ताओं के लिए स्नान का दिन कठिन बनाते हैं। अपने समूह के साथ योजना बनाएँ।",
    },
    advice: [
      {
        en: "**Never let an elder go into the crowd alone.** Give them a [family card](/family-card), their medicines and a warm layer.",
        hi: "**बुज़ुर्ग को भीड़ में कभी अकेले न जाने दें।** उन्हें [परिवार कार्ड](/family-card), उनकी दवाइयाँ और एक गर्म कपड़ा दें।",
      },
      {
        en: "A ghat near your camp is usually easier than the busy routes to the Sangam nose. Ask at a help desk or police post for the easiest way.",
        hi: "संगम नोज़ के भीड़ भरे रास्तों से अपने शिविर के पास का घाट प्रायः आसान रहता है। सबसे आसान रास्ता सहायता केंद्र या पुलिस चौकी से पूछें।",
      },
      {
        en: "For a medical emergency call **108** or **112**. Elderline **14567** helps senior citizens.",
        hi: "चिकित्सा आपात स्थिति में **108** या **112** पर कॉल करें। एल्डरलाइन **14567** वरिष्ठ नागरिकों की मदद करती है।",
      },
    ],
  },
};

export const PLAN_UI: Record<"en" | "hi", { notYetTitle: string; notYetText: string; officialHeading: string }> = {
  en: {
    officialHeading: "Official arrangements for this day",
    notYetTitle: "Not yet announced",
    notYetText:
      "The Mela administration has not yet published its plan for this snan day. When it does, it will be shown here with its source, and day-of changes on [Official updates](/updates). Until then, follow the police on the ground.",
  },
  hi: {
    officialHeading: "इस दिन की आधिकारिक व्यवस्था",
    notYetTitle: "अभी घोषित नहीं",
    notYetText:
      "मेला प्रशासन ने इस स्नान के लिए अपनी योजना अभी प्रकाशित नहीं की है। प्रकाशित होते ही वह यहाँ स्रोत के साथ दिखेगी, और उसी दिन के बदलाव [आधिकारिक सूचनाएँ](/updates) पर। तब तक मौके पर पुलिस का पालन करें।",
  },
};

/** Slot name for a section's official part (provided by the snan-day page). */
export const planSlot = (key: PlanKey) => `plan-${key}`;

/** Rule violations for one official part; empty when fine. Used by `pnpm check:safety`. */
export function officialPlanProblems(p: OfficialPlan): string[] {
  const out: string[] = [];
  if ((p.status === "official" || p.status === "field-verified") && p.items.length === 0) out.push(`status "${p.status}" needs items`);
  if (p.status === "unpublished" && p.items.length > 0) out.push("items need an official source: set status, source and checkedOn");
  if (p.status === "provisional") out.push("snan-day arrangements come from the official plan only, never provisional");
  for (const i of p.items) {
    if (!i.en.trim() || !i.hi.trim()) out.push("every item needs English and Hindi");
    if (!/[ऀ-ॿ]/.test(i.hi)) out.push(`Hindi item has no Devanagari: "${i.hi}"`);
  }
  return out;
}

/**
 * The five guide sections for a snan page in one language: heading, intro, the official part
 * (a slot the page fills with SnanPlanOfficial) and the general advice.
 */
export function snanPlanSections(lang: "en" | "hi"): { id: string; heading: string; blocks: ({ type: "p"; text: string } | { type: "ul"; items: string[] } | { type: "slot"; name: string })[] }[] {
  return PLAN_KEYS.map((key) => {
    const t = PLAN_TEXT[key];
    return {
      id: `plan-${key}`,
      heading: t.heading[lang],
      blocks: [
        { type: "p" as const, text: t.intro[lang] },
        { type: "slot" as const, name: planSlot(key) },
        { type: "ul" as const, items: t.advice.map((a) => a[lang]) },
      ],
    };
  });
}
