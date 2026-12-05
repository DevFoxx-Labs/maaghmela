import type { Notice } from "../types.ts";

/**
 * Your rights & grievances (DPDP Act ss.11–14, Rules 2025). Requests go by email until an
 * in-site request form with a grievance inbox exists (gap G-15).
 * DRAFT — needs a lawyer's review; Hindi needs a translator's review.
 */
export const grievanceNotice: Notice = {
  slug: "grievance",
  version: "2026-12-06",
  lastUpdated: "2026-12-06",
  status: "draft",
  en: {
    title: "Your rights and grievances",
    summary:
      "How to ask about, correct or delete your personal data, nominate someone, or raise a complaint. It is free.",
    sections: [
      {
        id: "grievance-officer",
        heading: "Our Grievance Officer",
        blocks: [
          { type: "contactCard" },
          {
            type: "p",
            text: "We acknowledge every request within **{{ackHours}} hours** and aim to resolve it within **{{resolveDays}} days**.",
          },
        ],
      },
      {
        id: "what-you-can-ask",
        heading: "What you can ask for",
        blocks: [
          {
            type: "ul",
            items: [
              "**A summary** of the personal data we hold about you, what we do with it, and who we shared it with.",
              "**Correction, completion or updating** of inaccurate or incomplete data.",
              "**Erasure** of your data, unless a law requires us to keep it. If we must keep something, we will tell you what and why.",
              "**Removal** of a photo, video or story in which you appear.",
              "**Nomination** of a person who can exercise your rights if you die or become unable to.",
              "**Withdrawal of consent.** For cookies, you can do this yourself in Cookie preferences.",
              "**A complaint** about how we handled your personal data.",
            ],
          },
          { type: "cookiePreferences", label: "Open Cookie preferences" },
        ],
      },
      {
        id: "how-to-ask",
        heading: "How to make a request",
        blocks: [
          {
            type: "p",
            text: "Email our Grievance Officer at [{{grievanceEmail}}](mailto:{{grievanceEmail}}) with the subject **\"Privacy request\"** and tell us:",
          },
          {
            type: "ul",
            items: [
              "your name and how we can reach you;",
              "what you want us to do (for example: a summary, a correction, removal of a photo);",
              "anything that helps us find the data, such as the page address, the date you emailed us, or the photo.",
            ],
          },
          {
            type: "p",
            text: "To protect you, we may ask you to confirm your identity before we share or change any data. We only ask for what we need to do that, and we don't keep it longer than necessary. Making a request is **free of charge**.",
          },
        ],
      },
      {
        id: "what-happens-next",
        heading: "What happens next",
        blocks: [
          {
            type: "ul",
            items: [
              "Within {{ackHours}} hours: we confirm we received your request.",
              "If needed: we ask you to confirm your identity.",
              "Within {{resolveDays}} days: we complete your request, or explain clearly why we can't (for example, a law requires us to keep the data).",
            ],
          },
        ],
      },
      {
        id: "data-protection-board",
        heading: "If you are not satisfied",
        blocks: [
          {
            type: "p",
            text: "If you are not satisfied with our response, you can complain to the **Data Protection Board of India**. The DPDP Act expects you to use our grievance process first.",
          },
        ],
      },
      {
        id: "your-duties",
        heading: "Your duties",
        blocks: [
          {
            type: "p",
            text: "The DPDP Act also asks people making requests not to give false information, not to pretend to be someone else, and not to file frivolous complaints.",
          },
        ],
      },
    ],
  },
  hi: {
    title: "आपके अधिकार और शिकायतें",
    summary:
      "अपने व्यक्तिगत डेटा के बारे में जानकारी कैसे माँगें, उसे कैसे सुधरवाएँ या मिटवाएँ, किसी को नामित कैसे करें, या शिकायत कैसे करें। यह निःशुल्क है।",
    sections: [
      {
        id: "grievance-officer",
        heading: "हमारे शिकायत अधिकारी",
        blocks: [
          { type: "contactCard" },
          {
            type: "p",
            text: "हम हर अनुरोध की पावती **{{ackHours}} घंटों** के भीतर देते हैं और **{{resolveDays}} दिनों** के भीतर उसका समाधान करने का प्रयास करते हैं।",
          },
        ],
      },
      {
        id: "what-you-can-ask",
        heading: "आप क्या माँग सकते हैं",
        blocks: [
          {
            type: "ul",
            items: [
              "हमारे पास आपके बारे में मौजूद व्यक्तिगत डेटा, उसके उपयोग और जिनके साथ साझा किया गया, उसका **सारांश**।",
              "गलत या अधूरे डेटा का **सुधार, पूर्ति या अद्यतन**।",
              "आपके डेटा को **मिटाना**, जब तक कोई कानून उसे रखना आवश्यक न करे। यदि हमें कुछ रखना पड़े, तो हम बताएँगे कि क्या और क्यों।",
              "ऐसी तस्वीर, वीडियो या कहानी को **हटाना** जिसमें आप हैं।",
              "ऐसे व्यक्ति का **नामांकन** जो आपकी मृत्यु या असमर्थता की स्थिति में आपके अधिकारों का उपयोग कर सके।",
              "**सहमति वापस लेना।** कुकी के लिए आप यह स्वयं कुकी प्राथमिकताओं में कर सकते हैं।",
              "आपके व्यक्तिगत डेटा के हमारे द्वारा उपयोग के बारे में **शिकायत**।",
            ],
          },
          { type: "cookiePreferences", label: "कुकी प्राथमिकताएँ खोलें" },
        ],
      },
      {
        id: "how-to-ask",
        heading: "अनुरोध कैसे करें",
        blocks: [
          {
            type: "p",
            text: "हमारे शिकायत अधिकारी को [{{grievanceEmail}}](mailto:{{grievanceEmail}}) पर **\"Privacy request\"** विषय के साथ ईमेल करें और बताएँ:",
          },
          {
            type: "ul",
            items: [
              "आपका नाम और हम आपसे कैसे संपर्क करें;",
              "आप हमसे क्या चाहते हैं (जैसे: सारांश, सुधार, तस्वीर हटाना);",
              "डेटा ढूँढने में मदद करने वाली कोई भी जानकारी, जैसे पेज का पता, आपने हमें किस तारीख को ईमेल किया, या तस्वीर।",
            ],
          },
          {
            type: "p",
            text: "आपकी सुरक्षा के लिए, कोई भी डेटा साझा करने या बदलने से पहले हम आपकी पहचान की पुष्टि माँग सकते हैं। हम उतना ही माँगते हैं जितना ज़रूरी है, और उसे ज़रूरत से अधिक समय नहीं रखते। अनुरोध करना **निःशुल्क** है।",
          },
        ],
      },
      {
        id: "what-happens-next",
        heading: "आगे क्या होता है",
        blocks: [
          {
            type: "ul",
            items: [
              "{{ackHours}} घंटों के भीतर: हम पुष्टि करते हैं कि आपका अनुरोध मिल गया।",
              "यदि ज़रूरी हो: हम आपसे पहचान की पुष्टि माँगते हैं।",
              "{{resolveDays}} दिनों के भीतर: हम आपका अनुरोध पूरा करते हैं, या स्पष्ट बताते हैं कि क्यों नहीं कर सकते (जैसे कोई कानून डेटा रखना आवश्यक करता है)।",
            ],
          },
        ],
      },
      {
        id: "data-protection-board",
        heading: "यदि आप संतुष्ट नहीं हैं",
        blocks: [
          {
            type: "p",
            text: "यदि आप हमारे जवाब से संतुष्ट नहीं हैं, तो आप **भारतीय डेटा संरक्षण बोर्ड** में शिकायत कर सकते हैं। DPDP अधिनियम अपेक्षा करता है कि आप पहले हमारी शिकायत प्रक्रिया का उपयोग करें।",
          },
        ],
      },
      {
        id: "your-duties",
        heading: "आपके कर्तव्य",
        blocks: [
          {
            type: "p",
            text: "DPDP अधिनियम अनुरोध करने वालों से यह भी अपेक्षा करता है कि वे गलत जानकारी न दें, किसी और का रूप धारण न करें, और तुच्छ शिकायतें दर्ज न करें।",
          },
        ],
      },
    ],
  },
};
