import type { Notice } from "../types.ts";

/**
 * Terms of Service for a read-only visitor guide (no accounts, no payments).
 * DRAFT — the liability, IP and jurisdiction clauses in particular need a lawyer's review;
 * Hindi needs a translator's review.
 */
export const termsOfService: Notice = {
  slug: "terms",
  version: "2026-12-06",
  lastUpdated: "2026-12-06",
  status: "draft",
  en: {
    title: "Terms of Service",
    summary:
      "The rules for using this guide. Please check important details such as dates, routes and safety advice with the official Mela administration before you travel.",
    sections: [
      {
        id: "about",
        heading: "About these terms",
        blocks: [
          {
            type: "p",
            text: "These terms apply when you use this website, which is run by **{{orgName}}**, {{orgAddress}}. By using the website you agree to them. If you don't agree, please don't use the website.",
          },
        ],
      },
      {
        id: "information-only",
        heading: "The guide is for information",
        blocks: [
          {
            type: "p",
            text: "We work to keep the guide accurate and up to date, but the Mela changes from year to year and day to day. **Dates, bathing days, routes, sectors, facilities and safety arrangements are set by the authorities** and can change at short notice. Always check them with official sources before you travel or make plans.",
          },
          {
            type: "p",
            text: "Nothing on this website is medical, legal or financial advice. In an emergency, contact the local authorities or emergency services.",
          },
        ],
      },
      {
        id: "acceptable-use",
        heading: "Using the website",
        blocks: [
          { type: "p", text: "Please don't:" },
          {
            type: "ul",
            items: [
              "break the law, or help anyone else do so, through the website;",
              "try to get unauthorised access to the website, its servers or its data, or disrupt it (for example by overloading it or introducing malicious code);",
              "copy the website's content in bulk, including by automated scraping, without our written permission;",
              "use the website to harass or harm anyone, including people shown in our stories.",
            ],
          },
        ],
      },
      {
        id: "content",
        heading: "Our content",
        blocks: [
          {
            type: "p",
            text: "The text, photographs, videos, maps, illustrations and design of this website belong to us or to people who allowed us to use them. You may view them and share links to our pages for personal, non-commercial use. Any other use, such as republishing or commercial use, needs our written permission.",
          },
          {
            type: "p",
            text: "If you appear in our content and want it removed, or you believe something on the website infringes your rights, contact us. See [Your rights and grievances]({{legalBase}}/grievance).",
          },
        ],
      },
      {
        id: "links",
        heading: "Links to other websites",
        blocks: [
          {
            type: "p",
            text: "We may link to websites run by others, such as official Mela or travel sites. We don't control them and aren't responsible for their content or how they handle your data. Please read their own terms and privacy notices.",
          },
        ],
      },
      {
        id: "liability",
        heading: "Our responsibility",
        blocks: [
          {
            type: "p",
            text: "We provide the website \"as is\". To the extent the law allows, we are not responsible for loss or damage arising from relying on information on the website that has changed or that you did not confirm with official sources, or from the website being temporarily unavailable. Nothing in these terms limits any responsibility that cannot be limited under Indian law.",
          },
        ],
      },
      {
        id: "privacy",
        heading: "Privacy",
        blocks: [
          {
            type: "p",
            text: "How we handle personal data is explained in our [Privacy Notice]({{legalBase}}/privacy) and [Cookie Policy]({{legalBase}}/cookies).",
          },
        ],
      },
      {
        id: "changes",
        heading: "Changes to these terms",
        blocks: [
          {
            type: "p",
            text: "We may update these terms. The version and date at the top of the page show when they last changed. Changes apply from the date they are published.",
          },
        ],
      },
      {
        id: "law",
        heading: "Governing law",
        blocks: [
          {
            type: "p",
            text: "These terms are governed by the laws of India. Courts at {{jurisdictionCity}} have jurisdiction over any dispute about them.",
          },
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        blocks: [
          {
            type: "p",
            text: "Questions about these terms: [{{contactEmail}}](mailto:{{contactEmail}}).",
          },
        ],
      },
    ],
  },
  hi: {
    title: "सेवा की शर्तें",
    summary:
      "इस गाइड के उपयोग के नियम। यात्रा से पहले तारीखें, मार्ग और सुरक्षा सलाह जैसी ज़रूरी जानकारी आधिकारिक मेला प्रशासन से अवश्य जाँच लें।",
    sections: [
      {
        id: "about",
        heading: "इन शर्तों के बारे में",
        blocks: [
          {
            type: "p",
            text: "ये शर्तें इस वेबसाइट के उपयोग पर लागू होती हैं, जिसे **{{orgName}}**, {{orgAddress}} चलाते हैं। वेबसाइट का उपयोग करके आप इन शर्तों से सहमत होते हैं। यदि आप सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग न करें।",
          },
        ],
      },
      {
        id: "information-only",
        heading: "यह गाइड केवल जानकारी के लिए है",
        blocks: [
          {
            type: "p",
            text: "हम गाइड को सटीक और अद्यतन रखने का प्रयास करते हैं, लेकिन मेला हर साल और हर दिन बदलता है। **तारीखें, स्नान पर्व, मार्ग, सेक्टर, सुविधाएँ और सुरक्षा व्यवस्था प्रशासन तय करता है** और ये कम समय में बदल सकती हैं। यात्रा या योजना से पहले इन्हें हमेशा आधिकारिक स्रोतों से जाँच लें।",
          },
          {
            type: "p",
            text: "इस वेबसाइट पर कुछ भी चिकित्सा, कानूनी या वित्तीय सलाह नहीं है। आपात स्थिति में स्थानीय प्रशासन या आपातकालीन सेवाओं से संपर्क करें।",
          },
        ],
      },
      {
        id: "acceptable-use",
        heading: "वेबसाइट का उपयोग",
        blocks: [
          { type: "p", text: "कृपया ये न करें:" },
          {
            type: "ul",
            items: [
              "वेबसाइट के माध्यम से कानून तोड़ना, या किसी और को ऐसा करने में मदद करना;",
              "वेबसाइट, उसके सर्वर या डेटा तक अनधिकृत पहुँच का प्रयास करना, या उसमें बाधा डालना (जैसे अधिक लोड डालकर या हानिकारक कोड डालकर);",
              "हमारी लिखित अनुमति के बिना वेबसाइट की सामग्री को बड़ी मात्रा में कॉपी करना, जिसमें स्वचालित स्क्रैपिंग भी शामिल है;",
              "वेबसाइट का उपयोग किसी को परेशान करने या नुकसान पहुँचाने के लिए करना, जिसमें हमारी कहानियों में दिखने वाले लोग भी शामिल हैं।",
            ],
          },
        ],
      },
      {
        id: "content",
        heading: "हमारी सामग्री",
        blocks: [
          {
            type: "p",
            text: "इस वेबसाइट के लेख, तस्वीरें, वीडियो, मानचित्र, चित्र और डिज़ाइन हमारे हैं या उन लोगों के हैं जिन्होंने हमें उनके उपयोग की अनुमति दी है। आप इन्हें देख सकते हैं और व्यक्तिगत, गैर-व्यावसायिक उपयोग के लिए हमारे पेजों के लिंक साझा कर सकते हैं। किसी अन्य उपयोग, जैसे पुनः प्रकाशन या व्यावसायिक उपयोग, के लिए हमारी लिखित अनुमति आवश्यक है।",
          },
          {
            type: "p",
            text: "यदि आप हमारी सामग्री में हैं और उसे हटवाना चाहते हैं, या आपको लगता है कि वेबसाइट पर कुछ आपके अधिकारों का उल्लंघन करता है, तो हमसे संपर्क करें। देखें [आपके अधिकार और शिकायतें]({{legalBase}}/grievance)।",
          },
        ],
      },
      {
        id: "links",
        heading: "अन्य वेबसाइटों के लिंक",
        blocks: [
          {
            type: "p",
            text: "हम दूसरों द्वारा चलाई जाने वाली वेबसाइटों, जैसे आधिकारिक मेला या यात्रा साइटों, के लिंक दे सकते हैं। उन पर हमारा नियंत्रण नहीं है और हम उनकी सामग्री या वे आपके डेटा को कैसे संभालते हैं, इसके लिए ज़िम्मेदार नहीं हैं। कृपया उनकी अपनी शर्तें और गोपनीयता सूचनाएँ पढ़ें।",
          },
        ],
      },
      {
        id: "liability",
        heading: "हमारी ज़िम्मेदारी",
        blocks: [
          {
            type: "p",
            text: "हम वेबसाइट \"जैसी है\" उपलब्ध कराते हैं। कानून जितनी अनुमति देता है, उस सीमा तक हम ऐसी हानि या नुकसान के लिए ज़िम्मेदार नहीं हैं जो वेबसाइट की ऐसी जानकारी पर भरोसा करने से हो जो बदल गई हो या जिसे आपने आधिकारिक स्रोतों से नहीं जाँचा, या वेबसाइट के अस्थायी रूप से उपलब्ध न होने से हो। इन शर्तों में कुछ भी ऐसी ज़िम्मेदारी को सीमित नहीं करता जिसे भारतीय कानून के तहत सीमित नहीं किया जा सकता।",
          },
        ],
      },
      {
        id: "privacy",
        heading: "गोपनीयता",
        blocks: [
          {
            type: "p",
            text: "हम व्यक्तिगत डेटा कैसे संभालते हैं, यह हमारी [गोपनीयता सूचना]({{legalBase}}/privacy) और [कुकी नीति]({{legalBase}}/cookies) में बताया गया है।",
          },
        ],
      },
      {
        id: "changes",
        heading: "इन शर्तों में बदलाव",
        blocks: [
          {
            type: "p",
            text: "हम इन शर्तों को अपडेट कर सकते हैं। पेज के ऊपर दिया संस्करण और तारीख बताते हैं कि ये पिछली बार कब बदलीं। बदलाव प्रकाशित होने की तारीख से लागू होते हैं।",
          },
        ],
      },
      {
        id: "law",
        heading: "लागू कानून",
        blocks: [
          {
            type: "p",
            text: "ये शर्तें भारत के कानूनों द्वारा शासित हैं। इनसे जुड़े किसी भी विवाद पर {{jurisdictionCity}} के न्यायालयों का क्षेत्राधिकार होगा।",
          },
        ],
      },
      {
        id: "contact",
        heading: "संपर्क",
        blocks: [
          {
            type: "p",
            text: "इन शर्तों के बारे में प्रश्न: [{{contactEmail}}](mailto:{{contactEmail}})।",
          },
        ],
      },
    ],
  },
};
