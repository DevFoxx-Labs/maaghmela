import type { Notice } from "../types.ts";
import { COOKIE_POLICY_VERSION } from "../../consent/cookie-registry.ts";

/**
 * Cookie Policy. The cookie table is generated from lib/consent/cookie-registry.ts, so this
 * text and the banner can't drift. Version follows the registry version.
 * DRAFT — needs a lawyer's review; Hindi needs a translator's review.
 */
export const cookiePolicy: Notice = {
  slug: "cookies",
  version: COOKIE_POLICY_VERSION,
  lastUpdated: COOKIE_POLICY_VERSION,
  status: "draft",
  en: {
    title: "Cookie Policy",
    summary:
      "We only use cookies that the website needs to work. We use no advertising, analytics or tracking cookies, and we will always ask before adding any optional ones.",
    sections: [
      {
        id: "what-are-cookies",
        heading: "What cookies are",
        blocks: [
          {
            type: "p",
            text: "Cookies are small text files a website stores on your device. Similar technologies, such as your browser's local storage, work the same way. In this policy \"cookies\" covers all of them.",
          },
        ],
      },
      {
        id: "cookies-we-use",
        heading: "The cookies we use",
        blocks: [
          {
            type: "p",
            text: "This is the complete list of cookies and storage that this website sets or allows other companies to set:",
          },
          { type: "cookieTable" },
        ],
      },
      {
        id: "optional-cookies",
        heading: "Optional cookies",
        blocks: [
          {
            type: "p",
            text: "Optional cookies (for example analytics, or videos and maps from other companies) are **off until you switch them on**. Before any optional cookie is used, we add it to the table above and show a banner where **Reject all** is as easy as **Accept all**. Closing the banner counts as rejecting. Scrolling or continuing to use the site is never treated as consent.",
          },
          {
            type: "p",
            text: "Right now this website uses **no optional cookies**, so you won't see a cookie banner.",
          },
        ],
      },
      {
        id: "change-your-choice",
        heading: "Changing your choice",
        blocks: [
          {
            type: "p",
            text: "Use **Cookie preferences** at the bottom of every page to see or change your choices at any time. Switching a category off takes effect immediately: we remove its cookies and stop loading the related service.",
          },
          { type: "cookiePreferences", label: "Open Cookie preferences" },
          {
            type: "p",
            text: "You can also block or delete cookies in your browser settings. If you block strictly necessary cookies, we can't remember your choices.",
          },
        ],
      },
      {
        id: "more-information",
        heading: "More information",
        blocks: [
          {
            type: "p",
            text: "How we handle personal data is explained in our [Privacy Notice]({{legalBase}}/privacy). Questions? Contact our Grievance Officer: [{{grievanceEmail}}](mailto:{{grievanceEmail}}).",
          },
        ],
      },
    ],
  },
  hi: {
    title: "कुकी नीति",
    summary:
      "हम केवल वही कुकी उपयोग करते हैं जिनके बिना वेबसाइट नहीं चल सकती। हम विज्ञापन, एनालिटिक्स या ट्रैकिंग कुकी का उपयोग नहीं करते, और कोई भी वैकल्पिक कुकी जोड़ने से पहले हमेशा पूछेंगे।",
    sections: [
      {
        id: "what-are-cookies",
        heading: "कुकी क्या हैं",
        blocks: [
          {
            type: "p",
            text: "कुकी छोटी टेक्स्ट फ़ाइलें होती हैं जिन्हें कोई वेबसाइट आपके डिवाइस पर रखती है। आपके ब्राउज़र की लोकल स्टोरेज जैसी मिलती-जुलती तकनीकें भी इसी तरह काम करती हैं। इस नीति में \"कुकी\" में ये सभी शामिल हैं।",
          },
        ],
      },
      {
        id: "cookies-we-use",
        heading: "हम कौन-सी कुकी उपयोग करते हैं",
        blocks: [
          {
            type: "p",
            text: "यह उन सभी कुकी और स्टोरेज की पूरी सूची है जो यह वेबसाइट लगाती है या दूसरी कंपनियों को लगाने देती है:",
          },
          { type: "cookieTable" },
        ],
      },
      {
        id: "optional-cookies",
        heading: "वैकल्पिक कुकी",
        blocks: [
          {
            type: "p",
            text: "वैकल्पिक कुकी (जैसे एनालिटिक्स, या दूसरी कंपनियों के वीडियो और मानचित्र) **तब तक बंद रहती हैं जब तक आप उन्हें चालू न करें**। किसी भी वैकल्पिक कुकी के उपयोग से पहले हम उसे ऊपर की तालिका में जोड़ेंगे और एक बैनर दिखाएँगे जिसमें **सभी अस्वीकार करें** उतना ही आसान होगा जितना **सभी स्वीकार करें**। बैनर बंद करना अस्वीकार माना जाता है। स्क्रॉल करना या साइट का उपयोग जारी रखना कभी सहमति नहीं माना जाता।",
          },
          {
            type: "p",
            text: "अभी यह वेबसाइट **कोई वैकल्पिक कुकी उपयोग नहीं करती**, इसलिए आपको कुकी बैनर नहीं दिखेगा।",
          },
        ],
      },
      {
        id: "change-your-choice",
        heading: "अपनी पसंद बदलना",
        blocks: [
          {
            type: "p",
            text: "अपनी पसंद कभी भी देखने या बदलने के लिए हर पेज के नीचे **कुकी प्राथमिकताएँ** का उपयोग करें। किसी श्रेणी को बंद करना तुरंत लागू होता है: हम उसकी कुकी हटा देते हैं और संबंधित सेवा लोड करना बंद कर देते हैं।",
          },
          { type: "cookiePreferences", label: "कुकी प्राथमिकताएँ खोलें" },
          {
            type: "p",
            text: "आप अपने ब्राउज़र की सेटिंग में भी कुकी रोक या हटा सकते हैं। यदि आप अनिवार्य कुकी रोकते हैं, तो हम आपकी पसंद याद नहीं रख पाएँगे।",
          },
        ],
      },
      {
        id: "more-information",
        heading: "अधिक जानकारी",
        blocks: [
          {
            type: "p",
            text: "हम व्यक्तिगत डेटा कैसे संभालते हैं, यह हमारी [गोपनीयता सूचना]({{legalBase}}/privacy) में बताया गया है। प्रश्न हों तो हमारे शिकायत अधिकारी से संपर्क करें: [{{grievanceEmail}}](mailto:{{grievanceEmail}})।",
          },
        ],
      },
    ],
  },
};
