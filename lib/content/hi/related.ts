/**
 * Hindi labels for "related" links and breadcrumbs, shared by every translated guide. Keyed by
 * href, so a translated page keeps exactly the English page's links. Missing href = build error.
 */
import { sections } from "../sections.ts";
import type { RelatedLink } from "../types.ts";

export const sectionHi = {
  handbook: "तीर्थयात्री पुस्तिका",
  discover: "जानें",
  safety: "सुरक्षा केंद्र",
  snan: "स्नान पर्व कैलेंडर",
  reach: "प्रयागराज की यात्रा",
  etiquette: "मेले के नियम और सामान",
  kalpvas: "कल्पवास का व्रत",
  essentials: "मेले में ज़रूरी सुविधाएँ",
  stay: "शिविर और ठहरना",
  map: "मेला मानचित्र",
} as const;

const relatedHi: Record<string, { label: string; description: string }> = {
  [sections.safety.href]: { label: sectionHi.safety, description: "आपातकालीन नंबर और किसी के खो जाने पर क्या करें" },
  [sections.snan.href]: { label: sectionHi.snan, description: "मुख्य स्नान के दिन, और कब सबसे ज़्यादा भीड़ होती है" },
  [sections.reach.href]: { label: sectionHi.reach, description: "ट्रेन, उड़ान, सड़क और स्नान के दिन का ट्रैफ़िक" },
  [sections.kalpvas.href]: { label: sectionHi.kalpvas, description: "पौष पूर्णिमा से माघी पूर्णिमा तक संगम पर एक महीना" },
  [sections.essentials.href]: { label: sectionHi.essentials, description: "चिकित्सा, पानी, शौचालय और सहायता केंद्र" },
  [sections.stay.href]: { label: sectionHi.stay, description: "कल्पवासी टेंट, शिविर और ठहरने की जगहें" },
  [sections.map.href]: { label: sectionHi.map, description: "नक्शे पर संगम, घाट, मंदिर और स्टेशन" },
  [sections.etiquette.href]: { label: sectionHi.etiquette, description: "सामान की सूची और भीड़ व नदी पर सुरक्षा" },
  "/discover/akharas": { label: "अखाड़े", description: "संन्यासियों के संप्रदाय, जिनके शिविरों में कल्पवासी कथा और सत्संग सुनने जाते हैं" },
  "/discover/mela-city": { label: "मेला नगरी", description: "सेक्टर, पुल और यह तंबुओं का नगर कैसे चलता है" },
};

/** The English related links with Hindi labels; throws if a link has no Hindi label. */
export function relatedInHindi(links: RelatedLink[]): RelatedLink[] {
  return links.map((r) => {
    const hi = relatedHi[r.href];
    if (!hi) throw new Error(`No Hindi label for related link ${r.href}`);
    return { ...r, ...hi };
  });
}
