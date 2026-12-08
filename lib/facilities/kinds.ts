/**
 * Kinds of Mela facility (implementation plan WP-05). Labels in English and Hindi.
 * `group` decides the colour and section; `mapCategory` is the Mela Atlas filter it shows under.
 */
export const FACILITY_KINDS = [
  "lost-found",
  "police",
  "help-desk",
  "medical",
  "hospital",
  "ambulance",
  "pharmacy",
  "water",
  "toilet",
  "changing-room",
  "cloakroom",
  "baby-care",
  "food-court",
  "parking",
  "pontoon-bridge",
  "sector-office",
] as const;

export type FacilityKind = (typeof FACILITY_KINDS)[number];

export type FacilityGroup = "help" | "health" | "basics" | "getting-around";

/** The map filters facilities appear under (one chip per group, not per kind). */
export type FacilityMapCategory = "f-help" | "f-health" | "f-basics" | "f-getting-around";

export const facilityGroups: Record<FacilityGroup, { label: string; labelHi: string; map: FacilityMapCategory }> = {
  help: { label: "Help & lost and found", labelHi: "मदद और खोया-पाया", map: "f-help" },
  health: { label: "Medical", labelHi: "चिकित्सा", map: "f-health" },
  basics: { label: "Water, toilets & more", labelHi: "पानी, शौचालय आदि", map: "f-basics" },
  "getting-around": { label: "Parking & bridges", labelHi: "पार्किंग और पुल", map: "f-getting-around" },
};

export const facilityKinds: Record<FacilityKind, { label: string; labelHi: string; group: FacilityGroup }> = {
  "lost-found": { label: "Lost and found (Khoya-Paya)", labelHi: "खोया-पाया केंद्र", group: "help" },
  police: { label: "Police post", labelHi: "पुलिस चौकी", group: "help" },
  "help-desk": { label: "Help desk", labelHi: "सहायता केंद्र", group: "help" },
  medical: { label: "Medical camp / first aid", labelHi: "चिकित्सा शिविर / प्राथमिक उपचार", group: "health" },
  hospital: { label: "Hospital", labelHi: "अस्पताल", group: "health" },
  ambulance: { label: "Ambulance point", labelHi: "एम्बुलेंस स्थल", group: "health" },
  pharmacy: { label: "Pharmacy", labelHi: "दवा की दुकान", group: "health" },
  water: { label: "Drinking water", labelHi: "पीने का पानी", group: "basics" },
  toilet: { label: "Toilets", labelHi: "शौचालय", group: "basics" },
  "changing-room": { label: "Changing room", labelHi: "कपड़े बदलने का कक्ष", group: "basics" },
  cloakroom: { label: "Cloakroom / luggage", labelHi: "अमानती घर / सामान", group: "basics" },
  "baby-care": { label: "Baby care / feeding room", labelHi: "शिशु देखभाल / स्तनपान कक्ष", group: "basics" },
  "food-court": { label: "Food court", labelHi: "भोजनालय", group: "basics" },
  parking: { label: "Parking", labelHi: "पार्किंग", group: "getting-around" },
  "pontoon-bridge": { label: "Pontoon bridge", labelHi: "पीपा पुल", group: "getting-around" },
  "sector-office": { label: "Sector office", labelHi: "सेक्टर कार्यालय", group: "help" },
};

export const FACILITY_GROUP_ORDER: FacilityGroup[] = ["help", "health", "basics", "getting-around"];
