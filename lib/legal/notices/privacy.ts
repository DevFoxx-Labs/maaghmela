import type { Notice } from "../types.ts";

/**
 * Privacy Notice (DPDP Act 2023 s.5 + DPDP Rules 2025). Describes ONLY what the site does today:
 * no accounts, no forms, no analytics/ads, no third-party requests, self-hosted fonts.
 * Any feature that adds personal data, a processor or a tracker must update this text,
 * bump `version`, and update the cookie registry in the same change.
 * DRAFT — needs a lawyer's review; Hindi needs a qualified translator's review.
 */
export const privacyNotice: Notice = {
  slug: "privacy",
  version: "2026-12-08",
  lastUpdated: "2026-12-08",
  status: "draft",
  en: {
    title: "Privacy Notice",
    summary:
      "You can use this guide without an account. We collect very little personal data, we do not sell it, and we do not use advertising, analytics or tracking cookies.",
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        blocks: [
          {
            type: "p",
            text: "This website is run by **{{orgName}}**, {{orgAddress}} (\"we\", \"us\"). Under India's Digital Personal Data Protection Act, 2023 (\"DPDP Act\") we are the **Data Fiduciary** for the personal data described in this notice: we decide why and how it is processed.",
          },
          {
            type: "p",
            text: "This notice explains what personal data we process, why, who else receives it, how long we keep it, and the rights you have.",
          },
        ],
      },
      {
        id: "data-we-process",
        heading: "What personal data we process and why",
        blocks: [
          {
            type: "table",
            head: ["Personal data", "Why we use it", "How long we keep it"],
            rows: [
              [
                "**Technical data when you visit**: your IP address, browser and device type, the page you asked for, and the date and time.",
                "To send you the pages you ask for, keep the website secure, and investigate misuse or attacks.",
                "{{logRetentionDays}} days, then deleted. Kept longer only if needed to investigate a specific security incident.",
              ],
              [
                "**Words you type in the search box.**",
                "To show you search results. They are not linked to your name or any account.",
                "Only as part of the technical data above.",
              ],
              [
                "**Your cookie choices**, stored in a cookie on your own device.",
                "To remember which optional cookies you allowed or refused, so we don't ask on every page.",
                "12 months, or until you change them or clear your cookies.",
              ],
              [
                "**The language you choose** in the language menu, stored in a cookie on your own device.",
                "To open the website in that language the next time you come back. It is set only when you pick a language.",
                "12 months, or until you pick another language or clear your cookies.",
              ],
              [
                "**Your location, only if you tap \"Share my location\"** on the Help page, **\"Show places near me\"** on the Places page, or **\"Show where I am\"** in the Mela Atlas (our map page). Your browser asks your permission first.",
                "To write a message with a map link on your own device, which you then send to whoever you choose, to sort the list of places by distance on your device, or to show your position and the way to your saved camp on the map. It is **never sent to us**.",
                "Not stored by us at all. It stays on your device and in the message you choose to send.",
              ],
              [
                "**The spot you save as \"My camp\"** in the Mela Atlas (our map page) (a map position you choose, and an optional label).",
                "To show you on the map how far and in which direction your camp is, so you can find your way back. It is kept **only in your browser's storage on your device** and is **never sent to us**.",
                "Until you tap \"Remove my camp\" or clear your browser data. We never have a copy.",
              ],
              [
                "**The family cards you make** on the Family card page: names, family phone numbers, where you stay, a meeting point, languages and, only if you type one, a medical note. A card may be about a **child** and the medical note is **health data**.",
                "To print the cards or save them as images, so a police officer or volunteer can call your family if someone is separated. The cards are made **entirely on your device**; they are **never sent to us** and we never have a copy.",
                "Deleted when you close the page. Kept in your browser's storage on your device only if you tick \"Remember on this phone\" (off by default), until you untick it, tap \"Delete all\" or clear your browser data.",
              ],
              [
                "**The offline copy of this guide** that your browser saves on your phone: public pages (Help, snan dates, guides, the map page) and, only if you tap \"Save map for offline\", the Mela map. It contains **no personal data**.",
                "So these pages and the map still open when your phone has no signal in the crowd. Nothing in it is sent to us; we only see the normal page requests your browser makes while online.",
                "Pages are refreshed when you visit and old versions are removed automatically. The saved map stays until you tap \"Remove saved map\" or clear your browser data.",
              ],
              [
                "**If you list a shop in our shops directory** (shop owners only): your mobile number, your name, your shop's name, category, description, what you sell, opening hours, languages, sector, landmark and map pin, and photos of your stall. If our field team visits your stall: a photo and the place it was taken. Your consent records and the history of changes to your listing.",
                "To create and secure your account (sign-in by a one-time code), show your shop to visitors, check listings before they appear, and prove what you agreed to. Your **number is shown to visitors only if you switch on \"Show my number to visitors\"** (off by default); you can switch it off at any time. Photos are re-saved without the hidden location data your camera adds.",
                "Until you delete the listing or your account; deleted listings are removed from the directory at once and from our database within 30 days. Field-visit photos: until 90 days after that year's Mela. Consent records: kept after deletion as proof of what you agreed, for as long as the law requires. Sign-in codes: 1 day.",
              ],
              [
                "**If you report a shop**: the reason, your note and, only if you give it, how to contact you. Your IP address is kept only in a scrambled form that can't be turned back into the address.",
                "To check the report and stop fake or fraudulent listings, and to stop one person sending many reports.",
                "180 days, then deleted.",
              ],
              [
                "**What you send us by email, phone call or WhatsApp**: your name, email address, phone number, and the content of your message or call.",
                "To reply to you, help you plan your visit, and handle privacy requests and grievances.",
                "Until your request is closed, then {{correspondenceRetentionYears}} years so we can show how we handled it. Then deleted.",
              ],
              [
                "**People shown in our photos, videos and stories**: name, image, voice and the story they shared.",
                "To publish the people-and-stories content of this guide, only with that person's permission.",
                "While the content is published. If the person withdraws permission, we remove it.",
              ],
            ],
          },
          {
            type: "p",
            text: "We process the data you choose to give us (for example by emailing us or agreeing to appear in a story) for the purpose you gave it for, and technical data to provide the website you asked to view and to keep it secure.",
          },
        ],
      },
      {
        id: "what-we-dont-do",
        heading: "What we don't do",
        blocks: [
          {
            type: "ul",
            items: [
              "We don't sell or rent personal data.",
              "We don't use advertising, analytics or social-media tracking cookies or pixels.",
              "We don't build profiles of visitors or show targeted ads.",
              "Our pages don't load fonts, scripts or images from other companies. Everything comes from our own website.",
            ],
          },
          {
            type: "p",
            text: "If we ever want to add optional cookies (for example analytics, or videos and maps from another company), we will update this notice and the [Cookie Policy]({{legalBase}}/cookies) first, and we will ask for your consent before they load. You can refuse with one click.",
          },
        ],
      },
      {
        id: "sharing",
        heading: "Who we share it with",
        blocks: [
          {
            type: "p",
            text: "We use these service providers (\"Data Processors\") who process data only on our instructions and only for the purposes above:",
          },
          {
            type: "table",
            head: ["Provider", "What they do for us", "Data involved"],
            rows: [
              ["{{hostingProvider}}", "Hosts the website and keeps the technical logs.", "Technical data, search words"],
              ["{{emailProvider}}", "Runs our email inbox.", "Emails you send us"],
              ["{{hostingProvider}} (database and photo storage)", "Stores shop-owner accounts, listings, photos and consent records.", "Shops directory data"],
              ["{{smsProvider}}", "Sends the one-time sign-in code by SMS to shop owners.", "Mobile number and the code"],
              [
                "WhatsApp (Meta Platforms), only if you choose to message us on WhatsApp",
                "Carries the chat between you and us. WhatsApp processes it under its own terms and privacy policy, and may process it outside India.",
                "Your phone number, name on WhatsApp and the messages you send",
              ],
            ],
          },
          {
            type: "p",
            text: "We may also disclose personal data when the law requires it, for example to a court or a government authority acting under law.",
          },
        ],
      },
      {
        id: "transfers",
        heading: "Processing outside India",
        blocks: [
          {
            type: "p",
            text: "Our servers are located in: {{hostingRegion}}. We do not transfer personal data to any country or territory that the Central Government has restricted under section 16 of the DPDP Act.",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights",
        blocks: [
          { type: "p", text: "Under the DPDP Act you have the right to:" },
          {
            type: "ul",
            items: [
              "**Access**: get a summary of the personal data we hold about you, what we do with it, and who we shared it with.",
              "**Correction, completion and updating** of your personal data.",
              "**Erasure** of your personal data, unless we must keep it to comply with a law.",
              "**Withdraw consent** at any time, as easily as you gave it.",
              "**Grievance redressal**: have your complaint handled by our Grievance Officer.",
              "**Nominate** another person to exercise your rights if you die or become unable to do so.",
            ],
          },
          {
            type: "p",
            text: "Using these rights is free. See [Your rights and grievances]({{legalBase}}/grievance) for how to make a request. We may ask you to confirm your identity before we act on a request.",
          },
        ],
      },
      {
        id: "withdraw-consent",
        heading: "How to withdraw consent",
        blocks: [
          {
            type: "p",
            text: "**Cookies:** open Cookie preferences (link at the bottom of every page) and switch any optional category off. It takes effect immediately: we stop the processing and remove the related cookies.",
          },
          { type: "cookiePreferences", label: "Open Cookie preferences" },
          {
            type: "p",
            text: "**Photos and stories:** if you appear in our content and want it removed, write to our Grievance Officer. We will remove it within {{resolveDays}} days.",
          },
          {
            type: "p",
            text: "Withdrawing consent does not affect processing that happened before you withdrew it.",
          },
        ],
      },
      {
        id: "children",
        heading: "Children",
        blocks: [
          {
            type: "p",
            text: "This guide is for a general audience. Only shop owners have accounts, and they must be 18 or older. We don't knowingly collect personal data from children (under 18). A family card you make for your child stays on your device: we never receive it. We don't track children's behaviour or show them targeted ads. We don't publish an identifiable child in our photos or stories without verifiable consent from a parent or lawful guardian. If you think a child has sent us personal data, contact our Grievance Officer and we will delete it.",
          },
        ],
      },
      {
        id: "security-breach",
        heading: "Security and data breaches",
        blocks: [
          {
            type: "p",
            text: "We use reasonable security safeguards: encrypted connections (HTTPS), security headers, restricted access to logs and mail, and keeping data only as long as stated above.",
          },
          {
            type: "p",
            text: "If a personal data breach happens, we will inform the Data Protection Board of India and every affected person without delay, as the DPDP Rules, 2025 require. We will tell you what happened, what it may mean for you, and what you can do.",
          },
        ],
      },
      {
        id: "grievance-officer",
        heading: "Grievance Officer",
        blocks: [
          {
            type: "p",
            text: "For questions, requests or complaints about your personal data, contact:",
          },
          { type: "contactCard" },
          {
            type: "p",
            text: "We acknowledge your message within {{ackHours}} hours and aim to resolve it within {{resolveDays}} days.",
          },
        ],
      },
      {
        id: "data-protection-board",
        heading: "Complaining to the Data Protection Board",
        blocks: [
          {
            type: "p",
            text: "If you are not satisfied with how we handled your grievance, you can complain to the **Data Protection Board of India**. Please contact our Grievance Officer first; the DPDP Act expects you to use our grievance process before going to the Board.",
          },
        ],
      },
      {
        id: "changes",
        heading: "Changes to this notice",
        blocks: [
          {
            type: "p",
            text: "When we change this notice we update the version and date at the top of this page. If a change affects how we use your personal data, we will tell you clearly on the website before it applies, and ask again for consent where needed.",
          },
          {
            type: "p",
            text: "This notice is available in English and [Hindi](/hi/legal/privacy). The website's menus and home page are also available in the other languages of the Eighth Schedule; where a page is not yet translated, the English version is shown and is the one that applies.",
          },
        ],
      },
    ],
  },
  hi: {
    title: "गोपनीयता सूचना",
    summary:
      "आप इस गाइड का उपयोग बिना खाता बनाए कर सकते हैं। हम बहुत कम व्यक्तिगत डेटा एकत्र करते हैं, उसे बेचते नहीं हैं, और विज्ञापन, एनालिटिक्स या ट्रैकिंग कुकी का उपयोग नहीं करते।",
    sections: [
      {
        id: "who-we-are",
        heading: "हम कौन हैं",
        blocks: [
          {
            type: "p",
            text: "यह वेबसाइट **{{orgName}}**, {{orgAddress}} (\"हम\") द्वारा चलाई जाती है। भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 (\"DPDP अधिनियम\") के तहत इस सूचना में बताए गए व्यक्तिगत डेटा के लिए हम **डेटा फ़िड्यूशियरी** हैं: हम तय करते हैं कि उसे क्यों और कैसे प्रोसेस किया जाता है।",
          },
          {
            type: "p",
            text: "यह सूचना बताती है कि हम कौन-सा व्यक्तिगत डेटा, क्यों प्रोसेस करते हैं, उसे और किसे मिलता है, हम उसे कितने समय रखते हैं, और आपके क्या अधिकार हैं।",
          },
        ],
      },
      {
        id: "data-we-process",
        heading: "हम कौन-सा व्यक्तिगत डेटा प्रोसेस करते हैं और क्यों",
        blocks: [
          {
            type: "table",
            head: ["व्यक्तिगत डेटा", "हम इसका उपयोग क्यों करते हैं", "हम इसे कितने समय रखते हैं"],
            rows: [
              [
                "**वेबसाइट देखते समय तकनीकी डेटा**: आपका IP पता, ब्राउज़र और डिवाइस का प्रकार, आपने कौन-सा पेज माँगा, और तारीख व समय।",
                "आपके माँगे गए पेज भेजने, वेबसाइट को सुरक्षित रखने, और दुरुपयोग या हमलों की जाँच के लिए।",
                "{{logRetentionDays}} दिन, फिर हटा दिया जाता है। किसी विशेष सुरक्षा घटना की जाँच के लिए ज़रूरी हो तभी अधिक समय।",
              ],
              [
                "**खोज बॉक्स में लिखे गए शब्द।**",
                "आपको खोज परिणाम दिखाने के लिए। ये आपके नाम या किसी खाते से नहीं जुड़े होते।",
                "केवल ऊपर दिए तकनीकी डेटा के हिस्से के रूप में।",
              ],
              [
                "**आपकी कुकी पसंद**, जो आपके अपने डिवाइस पर एक कुकी में रहती है।",
                "यह याद रखने के लिए कि आपने कौन-सी वैकल्पिक कुकी स्वीकार या अस्वीकार कीं, ताकि हर पेज पर न पूछना पड़े।",
                "12 महीने, या जब तक आप उसे बदल न दें या कुकी साफ़ न कर दें।",
              ],
              [
                "**भाषा मेन्यू में आपकी चुनी हुई भाषा**, जो आपके अपने डिवाइस पर एक कुकी में रहती है।",
                "अगली बार आने पर वेबसाइट उसी भाषा में खोलने के लिए। यह केवल तब लगती है जब आप कोई भाषा चुनते हैं।",
                "12 महीने, या जब तक आप दूसरी भाषा न चुनें या कुकी साफ़ न कर दें।",
              ],
              [
                "**आपकी लोकेशन, केवल तब जब आप सहायता पेज पर \"मेरी लोकेशन भेजें\", स्थान पेज पर \"मेरे पास के स्थान दिखाएँ\" या मेला मानचित्र पर \"मैं कहाँ हूँ, दिखाएँ\" दबाएँ।** आपका ब्राउज़र पहले आपकी अनुमति माँगता है।",
                "आपके अपने डिवाइस पर मानचित्र लिंक वाला एक संदेश बनाने के लिए, जिसे आप अपनी पसंद के व्यक्ति को भेजते हैं, अपने डिवाइस पर स्थानों की सूची दूरी के क्रम में लगाने के लिए, या मानचित्र पर आपकी जगह और आपके सहेजे कैंप तक की दिशा दिखाने के लिए। यह **हमें कभी नहीं भेजी जाती**।",
                "हम इसे बिल्कुल नहीं रखते। यह आपके डिवाइस पर और आपके भेजे संदेश में ही रहती है।",
              ],
              [
                "**मेला मानचित्र पर \"मेरा कैंप\" के रूप में सहेजी गई जगह** (आपकी चुनी हुई मानचित्र की जगह और एक वैकल्पिक नाम)।",
                "मानचित्र पर यह दिखाने के लिए कि आपका कैंप कितनी दूर और किस दिशा में है, ताकि आप वापस रास्ता ढूँढ सकें। यह **केवल आपके डिवाइस पर ब्राउज़र की स्टोरेज में** रहती है और **हमें कभी नहीं भेजी जाती**।",
                "जब तक आप \"मेरा कैंप हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ। हमारे पास इसकी कोई प्रति नहीं होती।",
              ],
              [
                "**आपके बनाए परिवार कार्ड** (परिवार कार्ड पेज पर): नाम, परिवार के फ़ोन नंबर, ठहरने की जगह, मिलने की जगह, भाषाएँ और, केवल तब जब आप लिखें, एक चिकित्सा नोट। कोई कार्ड किसी **बच्चे** का हो सकता है और चिकित्सा नोट **स्वास्थ्य संबंधी जानकारी** है।",
                "कार्ड छापने या चित्र के रूप में सहेजने के लिए, ताकि किसी के बिछड़ने पर पुलिसकर्मी या स्वयंसेवक आपके परिवार को फ़ोन कर सके। कार्ड **पूरी तरह आपके डिवाइस पर** बनते हैं; ये **हमें कभी नहीं भेजे जाते** और हमारे पास इनकी कोई प्रति नहीं होती।",
                "पेज बंद करने पर मिट जाते हैं। केवल तब आपके डिवाइस पर ब्राउज़र की स्टोरेज में रहते हैं जब आप \"इस फ़ोन पर याद रखें\" चुनें (शुरू में बंद), जब तक आप निशान न हटाएँ, \"सब हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ।",
              ],
              [
                "**इस गाइड की ऑफ़लाइन कॉपी**, जिसे आपका ब्राउज़र आपके फ़ोन में सहेजता है: सार्वजनिक पेज (मदद, स्नान तिथियाँ, गाइड, नक्शे का पेज) और, केवल तब जब आप \"नक्शा ऑफ़लाइन के लिए सहेजें\" दबाएँ, मेले का नक्शा। इसमें **कोई व्यक्तिगत जानकारी नहीं** होती।",
                "ताकि भीड़ में फ़ोन का नेटवर्क न होने पर भी ये पेज और नक्शा खुल सकें। इसमें से कुछ भी हमें नहीं भेजा जाता; ऑनलाइन रहते हुए आपका ब्राउज़र जो सामान्य पेज अनुरोध करता है, हम केवल वही देखते हैं।",
                "आपके आने पर पेज ताज़ा होते हैं और पुराने संस्करण अपने आप हटते हैं। सहेजा नक्शा तब तक रहता है जब तक आप \"सहेजा नक्शा हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ।",
              ],
              [
                "**अगर आप हमारी दुकान निर्देशिका में दुकान जोड़ते हैं** (केवल दुकानदार): आपका मोबाइल नंबर, आपका नाम, दुकान का नाम, श्रेणी, विवरण, क्या बेचते हैं, खुलने का समय, भाषाएँ, सेक्टर, पहचान की जगह और मानचित्र पिन, और आपके स्टॉल की तस्वीरें। अगर हमारी फ़ील्ड टीम आपके स्टॉल पर आए: एक तस्वीर और वह जगह जहाँ ली गई। आपकी सहमति के रिकॉर्ड और लिस्टिंग में हुए बदलावों का इतिहास।",
                "आपका खाता बनाने और सुरक्षित रखने (एक बार के कोड से साइन-इन), श्रद्धालुओं को आपकी दुकान दिखाने, लिस्टिंग दिखने से पहले जाँचने, और आपकी सहमति का प्रमाण रखने के लिए। आपका **नंबर श्रद्धालुओं को तभी दिखता है जब आप \"मेरा नंबर श्रद्धालुओं को दिखाएँ\" चालू करें** (शुरू में बंद); आप इसे कभी भी बंद कर सकते हैं। तस्वीरें कैमरे द्वारा जोड़ी गई छिपी लोकेशन जानकारी हटाकर सहेजी जाती हैं।",
                "जब तक आप लिस्टिंग या खाता न हटाएँ; हटाई गई लिस्टिंग निर्देशिका से तुरंत और हमारे डेटाबेस से 30 दिन में हट जाती है। फ़ील्ड विज़िट की तस्वीरें: उस वर्ष के मेले के 90 दिन बाद तक। सहमति के रिकॉर्ड: खाता हटने के बाद भी, आपकी सहमति के प्रमाण के रूप में, जब तक क़ानून माँगे। साइन-इन कोड: 1 दिन।",
              ],
              [
                "**अगर आप किसी दुकान की शिकायत करते हैं**: कारण, आपका नोट और, केवल अगर आप दें, आपसे संपर्क का तरीका। आपका IP पता केवल ऐसे बदले हुए रूप में रखा जाता है जिसे वापस पते में नहीं बदला जा सकता।",
                "शिकायत जाँचने और नक़ली या धोखेबाज़ लिस्टिंग रोकने के लिए, और एक ही व्यक्ति की बहुत सारी शिकायतें रोकने के लिए।",
                "180 दिन, फिर हटा दिया जाता है।",
              ],
              [
                "**आप हमें ईमेल, फ़ोन कॉल या WhatsApp पर जो भेजते हैं**: आपका नाम, ईमेल पता, फ़ोन नंबर, और संदेश या कॉल की सामग्री।",
                "आपको जवाब देने, आपकी यात्रा की योजना में मदद करने, और गोपनीयता अनुरोधों व शिकायतों को निपटाने के लिए।",
                "अनुरोध बंद होने तक, फिर {{correspondenceRetentionYears}} वर्ष ताकि हम दिखा सकें कि हमने उसे कैसे निपटाया। फिर हटा दिया जाता है।",
              ],
              [
                "**हमारी तस्वीरों, वीडियो और कहानियों में दिखने वाले लोग**: नाम, छवि, आवाज़ और उनकी साझा की गई कहानी।",
                "इस गाइड की लोगों और कहानियों वाली सामग्री प्रकाशित करने के लिए, केवल उस व्यक्ति की अनुमति से।",
                "जब तक सामग्री प्रकाशित है। व्यक्ति अनुमति वापस ले तो हम उसे हटा देते हैं।",
              ],
            ],
          },
          {
            type: "p",
            text: "आप जो डेटा स्वयं देते हैं (जैसे हमें ईमेल करके या किसी कहानी में आने की सहमति देकर), उसे हम उसी उद्देश्य के लिए प्रोसेस करते हैं जिसके लिए आपने दिया; और तकनीकी डेटा, आपके द्वारा माँगी गई वेबसाइट दिखाने और उसे सुरक्षित रखने के लिए।",
          },
        ],
      },
      {
        id: "what-we-dont-do",
        heading: "हम क्या नहीं करते",
        blocks: [
          {
            type: "ul",
            items: [
              "हम व्यक्तिगत डेटा बेचते या किराये पर नहीं देते।",
              "हम विज्ञापन, एनालिटिक्स या सोशल मीडिया ट्रैकिंग कुकी या पिक्सेल का उपयोग नहीं करते।",
              "हम आगंतुकों की प्रोफ़ाइल नहीं बनाते और लक्षित विज्ञापन नहीं दिखाते।",
              "हमारे पेज दूसरी कंपनियों से फ़ॉन्ट, स्क्रिप्ट या तस्वीरें लोड नहीं करते। सब कुछ हमारी अपनी वेबसाइट से आता है।",
            ],
          },
          {
            type: "p",
            text: "यदि हम कभी वैकल्पिक कुकी जोड़ना चाहें (जैसे एनालिटिक्स, या दूसरी कंपनी के वीडियो और मानचित्र), तो पहले यह सूचना और [कुकी नीति]({{legalBase}}/cookies) अपडेट करेंगे, और उनके लोड होने से पहले आपकी सहमति माँगेंगे। आप एक क्लिक में मना कर सकते हैं।",
          },
        ],
      },
      {
        id: "sharing",
        heading: "हम इसे किसके साथ साझा करते हैं",
        blocks: [
          {
            type: "p",
            text: "हम इन सेवा प्रदाताओं (\"डेटा प्रोसेसर\") का उपयोग करते हैं, जो डेटा केवल हमारे निर्देश पर और केवल ऊपर बताए उद्देश्यों के लिए प्रोसेस करते हैं:",
          },
          {
            type: "table",
            head: ["प्रदाता", "वे हमारे लिए क्या करते हैं", "संबंधित डेटा"],
            rows: [
              ["{{hostingProvider}}", "वेबसाइट होस्ट करते हैं और तकनीकी लॉग रखते हैं।", "तकनीकी डेटा, खोज शब्द"],
              ["{{emailProvider}}", "हमारा ईमेल इनबॉक्स चलाते हैं।", "आपके भेजे गए ईमेल"],
              ["{{hostingProvider}} (डेटाबेस और तस्वीरों का भंडारण)", "दुकानदारों के खाते, लिस्टिंग, तस्वीरें और सहमति के रिकॉर्ड रखते हैं।", "दुकान निर्देशिका का डेटा"],
              ["{{smsProvider}}", "दुकानदारों को साइन-इन का एक बार का कोड SMS से भेजते हैं।", "मोबाइल नंबर और कोड"],
              [
                "WhatsApp (Meta Platforms), केवल तब जब आप हमें WhatsApp पर संदेश भेजना चुनें",
                "आपके और हमारे बीच की चैट पहुँचाता है। WhatsApp इसे अपनी शर्तों और गोपनीयता नीति के अनुसार प्रोसेस करता है, और भारत के बाहर भी प्रोसेस कर सकता है।",
                "आपका फ़ोन नंबर, WhatsApp पर आपका नाम और आपके भेजे संदेश",
              ],
            ],
          },
          {
            type: "p",
            text: "कानून द्वारा आवश्यक होने पर, जैसे किसी न्यायालय या कानून के तहत काम कर रहे सरकारी प्राधिकरण को, हम व्यक्तिगत डेटा प्रकट कर सकते हैं।",
          },
        ],
      },
      {
        id: "transfers",
        heading: "भारत के बाहर प्रोसेसिंग",
        blocks: [
          {
            type: "p",
            text: "हमारे सर्वर यहाँ स्थित हैं: {{hostingRegion}}। हम किसी ऐसे देश या क्षेत्र में व्यक्तिगत डेटा नहीं भेजते जिसे केंद्र सरकार ने DPDP अधिनियम की धारा 16 के तहत प्रतिबंधित किया हो।",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "आपके अधिकार",
        blocks: [
          { type: "p", text: "DPDP अधिनियम के तहत आपको ये अधिकार हैं:" },
          {
            type: "ul",
            items: [
              "**जानकारी पाना**: हमारे पास आपके बारे में कौन-सा व्यक्तिगत डेटा है, हम उसका क्या करते हैं, और किसके साथ साझा किया, इसका सारांश।",
              "अपने व्यक्तिगत डेटा का **सुधार, पूर्ति और अद्यतन**।",
              "अपने व्यक्तिगत डेटा को **मिटवाना**, जब तक किसी कानून के पालन के लिए उसे रखना ज़रूरी न हो।",
              "किसी भी समय **सहमति वापस लेना**, उतनी ही आसानी से जितनी आसानी से दी थी।",
              "**शिकायत निवारण**: हमारे शिकायत अधिकारी द्वारा आपकी शिकायत का निपटारा।",
              "आपकी मृत्यु या असमर्थता की स्थिति में अपने अधिकारों के उपयोग के लिए किसी अन्य व्यक्ति को **नामित करना**।",
            ],
          },
          {
            type: "p",
            text: "इन अधिकारों का उपयोग निःशुल्क है। अनुरोध कैसे करें, यह [आपके अधिकार और शिकायतें]({{legalBase}}/grievance) पेज पर देखें। अनुरोध पर कार्रवाई से पहले हम आपकी पहचान की पुष्टि माँग सकते हैं।",
          },
        ],
      },
      {
        id: "withdraw-consent",
        heading: "सहमति कैसे वापस लें",
        blocks: [
          {
            type: "p",
            text: "**कुकी:** कुकी प्राथमिकताएँ खोलें (हर पेज के नीचे लिंक) और किसी भी वैकल्पिक श्रेणी को बंद करें। यह तुरंत लागू होता है: हम प्रोसेसिंग रोक देते हैं और संबंधित कुकी हटा देते हैं।",
          },
          { type: "cookiePreferences", label: "कुकी प्राथमिकताएँ खोलें" },
          {
            type: "p",
            text: "**तस्वीरें और कहानियाँ:** यदि आप हमारी सामग्री में हैं और उसे हटवाना चाहते हैं, तो हमारे शिकायत अधिकारी को लिखें। हम उसे {{resolveDays}} दिनों के भीतर हटा देंगे।",
          },
          {
            type: "p",
            text: "सहमति वापस लेने से उससे पहले हुई प्रोसेसिंग पर कोई असर नहीं पड़ता।",
          },
        ],
      },
      {
        id: "children",
        heading: "बच्चे",
        blocks: [
          {
            type: "p",
            text: "यह गाइड सामान्य दर्शकों के लिए है। केवल दुकानदारों के खाते होते हैं, और उनकी उम्र 18 वर्ष या अधिक होनी चाहिए। हम जानबूझकर बच्चों (18 वर्ष से कम) का व्यक्तिगत डेटा एकत्र नहीं करते। अपने बच्चे के लिए बनाया गया परिवार कार्ड आपके डिवाइस पर ही रहता है: वह हमें कभी नहीं मिलता। हम बच्चों के व्यवहार को ट्रैक नहीं करते और उन्हें लक्षित विज्ञापन नहीं दिखाते। माता-पिता या कानूनी अभिभावक की सत्यापन योग्य सहमति के बिना हम अपनी तस्वीरों या कहानियों में किसी पहचाने जा सकने वाले बच्चे को प्रकाशित नहीं करते। यदि आपको लगता है कि किसी बच्चे ने हमें व्यक्तिगत डेटा भेजा है, तो हमारे शिकायत अधिकारी से संपर्क करें, हम उसे हटा देंगे।",
          },
        ],
      },
      {
        id: "security-breach",
        heading: "सुरक्षा और डेटा उल्लंघन",
        blocks: [
          {
            type: "p",
            text: "हम उचित सुरक्षा उपाय अपनाते हैं: एन्क्रिप्टेड कनेक्शन (HTTPS), सुरक्षा हेडर, लॉग और मेल तक सीमित पहुँच, और डेटा केवल ऊपर बताए समय तक रखना।",
          },
          {
            type: "p",
            text: "यदि व्यक्तिगत डेटा का उल्लंघन होता है, तो DPDP नियम, 2025 के अनुसार हम बिना देरी भारतीय डेटा संरक्षण बोर्ड और हर प्रभावित व्यक्ति को सूचित करेंगे। हम बताएँगे कि क्या हुआ, आपके लिए इसका क्या अर्थ हो सकता है, और आप क्या कर सकते हैं।",
          },
        ],
      },
      {
        id: "grievance-officer",
        heading: "शिकायत अधिकारी",
        blocks: [
          { type: "p", text: "अपने व्यक्तिगत डेटा से जुड़े प्रश्न, अनुरोध या शिकायत के लिए संपर्क करें:" },
          { type: "contactCard" },
          {
            type: "p",
            text: "हम {{ackHours}} घंटों के भीतर आपके संदेश की पावती देते हैं और {{resolveDays}} दिनों के भीतर उसका समाधान करने का प्रयास करते हैं।",
          },
        ],
      },
      {
        id: "data-protection-board",
        heading: "डेटा संरक्षण बोर्ड में शिकायत",
        blocks: [
          {
            type: "p",
            text: "यदि आप हमारे द्वारा आपकी शिकायत के निपटारे से संतुष्ट नहीं हैं, तो आप **भारतीय डेटा संरक्षण बोर्ड** में शिकायत कर सकते हैं। कृपया पहले हमारे शिकायत अधिकारी से संपर्क करें; DPDP अधिनियम अपेक्षा करता है कि बोर्ड जाने से पहले आप हमारी शिकायत प्रक्रिया का उपयोग करें।",
          },
        ],
      },
      {
        id: "changes",
        heading: "इस सूचना में बदलाव",
        blocks: [
          {
            type: "p",
            text: "जब हम यह सूचना बदलते हैं, तो इस पेज के ऊपर संस्करण और तारीख अपडेट करते हैं। यदि किसी बदलाव से आपके व्यक्तिगत डेटा के उपयोग पर असर पड़ता है, तो लागू होने से पहले हम वेबसाइट पर स्पष्ट रूप से बताएँगे, और जहाँ ज़रूरी हो वहाँ फिर से सहमति माँगेंगे।",
          },
          {
            type: "p",
            text: "यह सूचना हिंदी और [अंग्रेज़ी](/en/legal/privacy) में उपलब्ध है। वेबसाइट के मेन्यू और होम पेज संविधान की आठवीं अनुसूची की अन्य भाषाओं में भी उपलब्ध हैं; जहाँ कोई पेज अभी अनुवादित नहीं है, वहाँ अंग्रेज़ी संस्करण दिखाया जाता है और वही लागू होता है।",
          },
        ],
      },
    ],
  },
};
