import type { Notice } from "../types.ts";

/**
 * Vendor Terms (Partner/Vendor Terms for the shops directory, plan docs/plan/shops-directory.md §8).
 * Covers phase D1 only: a free listing, no payments through us. Phases D2/D3 (orders, payments,
 * paid listings) need a new version plus a Refund & Cancellation Policy before they launch.
 * DRAFT — needs a lawyer's review (incl. whether the Consumer Protection (E-Commerce) Rules, 2020
 * apply to a free directory); Hindi needs a qualified translator's review.
 */
export const vendorTerms: Notice = {
  slug: "vendor-terms",
  version: "2026-12-08",
  lastUpdated: "2026-12-08",
  status: "draft",
  en: {
    title: "Vendor Terms (Shops directory)",
    summary:
      "The rules for listing a shop or stall at the Magh Mela in our free shops directory: who can list, what we check, what is not allowed, and how to leave.",
    sections: [
      {
        id: "about",
        heading: "What this is",
        blocks: [
          {
            type: "p",
            text: "**{{orgName}}** (\"we\") runs a free directory of shops and stalls at the Magh Mela, so visitors can find them. These terms apply when you (\"the shop owner\") create an account and list a shop. They sit alongside our [Terms of Service]({{legalBase}}/terms) and the [Privacy Notice]({{legalBase}}/privacy).",
          },
          {
            type: "p",
            text: "**Listing is free.** We do not sell anything, take payments or take orders for you. Visitors deal with you directly, and any sale is between you and the buyer. We are not an official body of the Mela administration.",
          },
        ],
      },
      {
        id: "who-can-list",
        heading: "Who can list",
        blocks: [
          {
            type: "ul",
            items: [
              "You are **18 or older**.",
              "You run, or are allowed to represent, a real shop, stall or service in the Magh Mela area.",
              "You sign in with **your own mobile number**, verified by a one-time code.",
              "If a member of our field team helps you sign up, the code comes to your phone, you read these terms (or have them read to you) and **you** decide to agree.",
            ],
          },
        ],
      },
      {
        id: "your-listing",
        heading: "Your listing",
        blocks: [
          {
            type: "ul",
            items: [
              "What you write must be **true**: shop name, what you sell, where the stall is and when it is open.",
              "Photos must be of **your own stall or goods**, and must not show other people's faces without their permission.",
              "Your mobile number is **not shown** to visitors unless you switch on \"Show my number to visitors\". You can switch it off at any time and it stops showing at once.",
              "You are responsible for your goods and services, their prices and quality, and any licence, permission or tax registration the law or the Mela administration requires.",
            ],
          },
        ],
      },
      {
        id: "not-allowed",
        heading: "What is not allowed",
        blocks: [
          {
            type: "ul",
            items: [
              "Asking visitors to pay an **advance** through the directory, or putting UPI IDs, bank details or payment links in your listing text.",
              "Fake shops, pretending to be another shop, or false claims (for example \"official\", \"approved by the Mela\").",
              "Goods or services the law forbids, and anything offensive to any faith, community or person.",
              "Links to other websites, or contact numbers of other people.",
            ],
          },
        ],
      },
      {
        id: "review",
        heading: "How we check listings",
        blocks: [
          {
            type: "p",
            text: "Every new listing, and every change to its text, is **checked by our team before it is shown**. We may ask you to change something, refuse a listing, or hide or remove it, with a reason.",
          },
          {
            type: "p",
            text: "Visitors can report a listing. If several people report it, it is hidden until our team looks at it.",
          },
          {
            type: "p",
            text: "Listings show **how they were checked**: \"Details from the shop owner\", \"Visited by our team\" (with the date), or \"Matches the Mela allotment list\" (with the source and date). A badge only says what we checked; it is not a guarantee of your goods.",
          },
        ],
      },
      {
        id: "leaving",
        heading: "Pausing, deleting and leaving",
        blocks: [
          {
            type: "p",
            text: "You can pause or delete a listing, download your data and **delete your account** from your shop page at any time, free of charge. Deleting removes your listings from the directory at once. We keep a record that you agreed to these terms, as the [Privacy Notice]({{legalBase}}/privacy) explains.",
          },
          {
            type: "p",
            text: "We may suspend an account that breaks these terms, after telling you why, or at once in case of fraud or a risk to visitors.",
          },
        ],
      },
      {
        id: "liability",
        heading: "Our responsibility",
        blocks: [
          {
            type: "p",
            text: "We try to keep the directory accurate and available, but we cannot promise that it will always work, especially on crowded days. We are not responsible for sales, disputes or losses between you and visitors, except where the law says otherwise.",
          },
        ],
      },
      {
        id: "changes-contact",
        heading: "Changes and contact",
        blocks: [
          {
            type: "p",
            text: "If we change these terms we will show the new version and ask you to agree again before you continue. Questions or complaints: our Grievance Officer at [{{grievanceEmail}}](mailto:{{grievanceEmail}}). These terms are governed by Indian law; courts at {{jurisdictionCity}} have jurisdiction.",
          },
        ],
      },
    ],
  },
  hi: {
    title: "विक्रेता शर्तें (दुकान निर्देशिका)",
    summary:
      "माघ मेले की दुकान या स्टॉल को हमारी मुफ़्त दुकान निर्देशिका में जोड़ने के नियम: कौन जोड़ सकता है, हम क्या जाँचते हैं, क्या मना है, और कैसे हटें।",
    sections: [
      {
        id: "about",
        heading: "यह क्या है",
        blocks: [
          {
            type: "p",
            text: "**{{orgName}}** (\"हम\") माघ मेले की दुकानों और स्टॉलों की एक मुफ़्त निर्देशिका चलाते हैं, ताकि श्रद्धालु उन्हें ढूँढ सकें। जब आप (\"दुकानदार\") खाता बनाते हैं और दुकान जोड़ते हैं, तब ये शर्तें लागू होती हैं। ये हमारी [सेवा की शर्तों]({{legalBase}}/terms) और [गोपनीयता सूचना]({{legalBase}}/privacy) के साथ लागू होती हैं।",
          },
          {
            type: "p",
            text: "**दुकान जोड़ना मुफ़्त है।** हम आपकी ओर से कुछ नहीं बेचते, न भुगतान लेते हैं, न ऑर्डर। श्रद्धालु सीधे आपसे बात करते हैं, और कोई भी बिक्री आपके और ख़रीदार के बीच होती है। हम मेला प्रशासन की कोई आधिकारिक संस्था नहीं हैं।",
          },
        ],
      },
      {
        id: "who-can-list",
        heading: "कौन जोड़ सकता है",
        blocks: [
          {
            type: "ul",
            items: [
              "आपकी उम्र **18 वर्ष या अधिक** है।",
              "आप माघ मेला क्षेत्र में कोई असली दुकान, स्टॉल या सेवा चलाते हैं, या उसकी ओर से काम करने की अनुमति रखते हैं।",
              "आप **अपने मोबाइल नंबर** से साइन इन करते हैं, जो एक बार के कोड से सत्यापित होता है।",
              "अगर हमारी फ़ील्ड टीम का कोई सदस्य साइन अप में मदद करता है, तो कोड आपके फ़ोन पर आता है, आप ये शर्तें पढ़ते हैं (या आपको पढ़कर सुनाई जाती हैं) और सहमति का फ़ैसला **आप** करते हैं।",
            ],
          },
        ],
      },
      {
        id: "your-listing",
        heading: "आपकी लिस्टिंग",
        blocks: [
          {
            type: "ul",
            items: [
              "आप जो लिखें वह **सच** होना चाहिए: दुकान का नाम, क्या बेचते हैं, स्टॉल कहाँ है और कब खुला रहता है।",
              "फ़ोटो **आपके अपने स्टॉल या सामान** की होनी चाहिए, और उनमें दूसरे लोगों के चेहरे उनकी अनुमति के बिना नहीं होने चाहिए।",
              "आपका मोबाइल नंबर श्रद्धालुओं को **तब तक नहीं दिखता** जब तक आप \"मेरा नंबर श्रद्धालुओं को दिखाएँ\" चालू न करें। आप इसे कभी भी बंद कर सकते हैं और नंबर तुरंत दिखना बंद हो जाता है।",
              "अपने सामान और सेवाओं, उनकी क़ीमत और गुणवत्ता, और क़ानून या मेला प्रशासन द्वारा माँगे गए किसी भी लाइसेंस, अनुमति या कर पंजीकरण की ज़िम्मेदारी आपकी है।",
            ],
          },
        ],
      },
      {
        id: "not-allowed",
        heading: "क्या मना है",
        blocks: [
          {
            type: "ul",
            items: [
              "निर्देशिका के ज़रिए श्रद्धालुओं से **एडवांस** माँगना, या लिस्टिंग में UPI ID, बैंक विवरण या भुगतान लिंक लिखना।",
              "नक़ली दुकान, किसी दूसरी दुकान के नाम से लिस्टिंग, या झूठे दावे (जैसे \"आधिकारिक\", \"मेले द्वारा स्वीकृत\")।",
              "क़ानून द्वारा मना सामान या सेवाएँ, और किसी भी आस्था, समुदाय या व्यक्ति के लिए अपमानजनक कुछ भी।",
              "दूसरी वेबसाइटों के लिंक, या दूसरे लोगों के संपर्क नंबर।",
            ],
          },
        ],
      },
      {
        id: "review",
        heading: "हम लिस्टिंग कैसे जाँचते हैं",
        blocks: [
          {
            type: "p",
            text: "हर नई लिस्टिंग, और उसके लेख में हर बदलाव, **दिखाए जाने से पहले हमारी टीम जाँचती है**। हम आपसे कुछ बदलने को कह सकते हैं, लिस्टिंग अस्वीकार कर सकते हैं, या कारण बताकर उसे छिपा या हटा सकते हैं।",
          },
          {
            type: "p",
            text: "श्रद्धालु किसी लिस्टिंग की शिकायत कर सकते हैं। अगर कई लोग शिकायत करें, तो हमारी टीम के देखने तक वह छिप जाती है।",
          },
          {
            type: "p",
            text: "लिस्टिंग पर लिखा होता है कि **उसे कैसे जाँचा गया**: \"दुकानदार की दी हुई जानकारी\", \"हमारी टीम ने देखा\" (तारीख़ के साथ), या \"मेला आवंटन सूची से मेल खाता है\" (स्रोत और तारीख़ के साथ)। बैज सिर्फ़ यह बताता है कि हमने क्या जाँचा; यह आपके सामान की गारंटी नहीं है।",
          },
        ],
      },
      {
        id: "leaving",
        heading: "रोकना, हटाना और छोड़ना",
        blocks: [
          {
            type: "p",
            text: "आप अपने दुकान पेज से कभी भी, मुफ़्त में, लिस्टिंग रोक या हटा सकते हैं, अपना डेटा डाउनलोड कर सकते हैं और **अपना खाता हटा सकते हैं**। हटाने पर आपकी लिस्टिंग निर्देशिका से तुरंत हट जाती है। आपने इन शर्तों पर सहमति दी थी, इसका रिकॉर्ड हम रखते हैं, जैसा [गोपनीयता सूचना]({{legalBase}}/privacy) में बताया गया है।",
          },
          {
            type: "p",
            text: "इन शर्तों को तोड़ने वाले खाते को हम कारण बताकर निलंबित कर सकते हैं, या धोखाधड़ी या श्रद्धालुओं के लिए ख़तरे की स्थिति में तुरंत।",
          },
        ],
      },
      {
        id: "liability",
        heading: "हमारी ज़िम्मेदारी",
        blocks: [
          {
            type: "p",
            text: "हम निर्देशिका को सही और उपलब्ध रखने की कोशिश करते हैं, पर यह वादा नहीं कर सकते कि यह हमेशा चलेगी, ख़ासकर भीड़ वाले दिनों में। आपके और श्रद्धालुओं के बीच की बिक्री, विवाद या नुक़सान के लिए हम ज़िम्मेदार नहीं हैं, सिवाय जहाँ क़ानून कुछ और कहे।",
          },
        ],
      },
      {
        id: "changes-contact",
        heading: "बदलाव और संपर्क",
        blocks: [
          {
            type: "p",
            text: "अगर हम ये शर्तें बदलते हैं, तो नया संस्करण दिखाएँगे और आगे बढ़ने से पहले आपसे फिर सहमति माँगेंगे। प्रश्न या शिकायत: हमारे शिकायत अधिकारी, [{{grievanceEmail}}](mailto:{{grievanceEmail}})। ये शर्तें भारतीय क़ानून के अधीन हैं; {{jurisdictionCity}} की अदालतों का क्षेत्राधिकार है।",
          },
        ],
      },
    ],
  },
};
