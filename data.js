// Harsh Graphics & Video — Portfolio Catalog & Multilingual Copy (MR / HI / EN)

// ==================== VIDEO CDN CONFIG (CLOUDFLARE R2) ====================
// Keep empty "" for local preview (uses ./assets/videos/...).
// After uploading assets/videos/ to Cloudflare R2, paste your public R2 URL here ONCE:
// Example: const VIDEO_BASE_URL = "https://pub-xxxxxxxxxxxx.r2.dev";
// (No trailing slash at the end.)
const VIDEO_BASE_URL = "";

const STUDIO_CONTACT = {
  whatsapp: "919623513399",
  whatsappDisplay: "+91 96235 13399",
  phone: "919067562789",
  phoneDisplay: "+91 90675 62789",
  email: "harshgraphicsandvideos@gmail.com",
  city: "Kolhapur, Maharashtra",
  address: "787 E Ward, Maldar Heights, Shahupuri 5th lane, Opp. Sona Auto, Kolhapur, Maharashtra, India.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=787+E+Ward+Maldar+Heights+Shahupuri+5th+lane+Opp+Sona+Auto+Kolhapur+Maharashtra+India",
  instagram: "https://www.instagram.com/harshgraphicsandvideos/",
  facebook: "https://www.facebook.com/share/1AAoVLq9CD/",
  youtube: "https://youtube.com/@harshgraphicsandvideos8?si=HXDioK1ODPRGLyhz"
};

const PORTFOLIO_ITEMS = [
  {
    id: "vaibhav-aditi-teaser",
    title: "Vaibhav & Aditi",
    category: "Teaser",
    duration: "01:06",
    resolution: "4K",
    ratio: "16:9",
    isSquare: false,
    featured: true,
    src: "./assets/videos/vaibhav-aditi-teaser.mp4",
    thumb: "./assets/thumbs/poster_14.jpg",
    subtitle: {
      mr: "सिनेमॅटिक वेडिंग टीझर • 4K एडिट",
      hi: "सिनेमैटिक वेडिंग टीज़र • 4K एडिट",
      en: "Cinematic Wedding Teaser • 4K Edit"
    }
  },
  {
    id: "vaibhav-aditi-highlight-1",
    title: "Vaibhav & Aditi — Highlight",
    category: "Highlight",
    duration: "03:21",
    resolution: "4K",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/vaibhav-aditi-highlight-1.mp4",
    thumb: "./assets/thumbs/poster_02.jpg",
    subtitle: {
      mr: "वेडिंग हायलाइट फिल्म • 4K कलर ग्रेडिंग",
      hi: "वेडिंग हाइलाइट फिल्म • 4K कलर ग्रेडिंग",
      en: "Wedding Highlight Film • 4K Color Grade"
    }
  },
  {
    id: "mangesh-komal-vidhi",
    title: "Mangesh & Komal — Vidhi",
    category: "Reels",
    duration: "00:54",
    resolution: "HD",
    ratio: "5:4",
    isSquare: true,
    src: "./assets/videos/mangesh-komal-vidhi.mp4",
    thumb: "./assets/thumbs/poster_10.jpg",
    subtitle: {
      mr: "विधी स्पेशल रील • सोशल मीडिया कट",
      hi: "विधि स्पेशल रील • सोशल मीडिया कट",
      en: "Vidhi Special Reel • Social Media Cut"
    }
  },
  {
    id: "aishwaraya-pratik-vidhi",
    title: "Aishwarya & Pratik — Vidhi",
    category: "Teaser",
    duration: "02:40",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/aishwaraya-pratik-vidhi.mp4",
    thumb: "./assets/thumbs/poster_17.jpg",
    subtitle: {
      mr: "भावनिक विधी टीझर फिल्म",
      hi: "भावनात्मक विधि टीज़र फिल्म",
      en: "Emotional Vidhi Teaser Film"
    }
  },
  {
    id: "tarnnum-shabazali-prewedding",
    title: "Tarnnum & Shabazali",
    category: "Prewedding",
    duration: "00:58",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/tarnnum-shabazali-prewedding.mp4",
    thumb: "./assets/thumbs/poster_08.jpg",
    subtitle: {
      mr: "व्हाइट ड्रेस प्री-वेडिंग फिल्म",
      hi: "व्हाइट ड्रेस प्री-वेडिंग फिल्म",
      en: "White Dress Pre-Wedding Film"
    }
  },
  {
    id: "aditya-magdum-reel",
    title: "Aditya Magdum — Wedding Reel",
    category: "Reels",
    duration: "00:34",
    resolution: "HD",
    ratio: "1:1",
    isSquare: true,
    src: "./assets/videos/aditya-magdum-reel.mp4",
    thumb: "./assets/thumbs/poster_09.jpg",
    subtitle: {
      mr: "रॉयल वेडिंग मोमेंट रील",
      hi: "रॉयल वेडिंग मोमेंट रील",
      en: "Royal Wedding Moment Reel"
    }
  },
  {
    id: "prajwalsinh-yashsvini-highlight",
    title: "Prajwalsinh & Yashsvini",
    category: "Highlight",
    duration: "04:14",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/prajwalsinh-yashsvini-highlight.mp4",
    thumb: "./assets/thumbs/poster_03.jpg",
    subtitle: {
      mr: "सिनेमॅटिक वेडिंग हायलाइट",
      hi: "सिनेमैटिक वेडिंग हाइलाइट",
      en: "Cinematic Wedding Highlight"
    }
  },
  {
    id: "mangesh-komal-traditional",
    title: "Mangesh & Komal — Traditional",
    category: "Prewedding",
    duration: "00:49",
    resolution: "HD",
    ratio: "1:1",
    isSquare: true,
    src: "./assets/videos/mangesh-komal-traditional.mp4",
    thumb: "./assets/thumbs/poster_07.jpg",
    subtitle: {
      mr: "पारंपरिक हेरिटेज प्री-वेडिंग रील",
      hi: "पारंपरिक हेरिटेज प्री-वेडिंग रील",
      en: "Traditional Heritage Pre-Wedding Reel"
    }
  },
  {
    id: "sangeet-aa-teaser",
    title: "A & A — Sangeet Night",
    category: "Teaser",
    duration: "01:05",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/sangeet-aa-teaser.mp4",
    thumb: "./assets/thumbs/poster_15.jpg",
    subtitle: {
      mr: "हाय-एनर्जी संगीत नाइट टीझर",
      hi: "हाई-एनर्जी संगीत नाइट टीज़र",
      en: "High-Energy Sangeet Night Teaser"
    }
  },
  {
    id: "aa-full-film",
    title: "A & A — Grand Wedding Film",
    category: "Full Film",
    duration: "12:58",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/aa-full-film.mp4",
    thumb: "./assets/thumbs/poster_01.jpg",
    subtitle: {
      mr: "संपूर्ण वेडिंग फिल्म एडिट • १३ मिनिटे",
      hi: "संपूर्ण वेडिंग फिल्म एडिट • 13 मिनट",
      en: "Complete Wedding Film Edit • 13 Min"
    }
  },
  {
    id: "vaibhav-aditi-4k-cut",
    title: "Vaibhav & Aditi — 4K Cut",
    category: "Highlight",
    duration: "02:35",
    resolution: "4K",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/vaibhav-aditi-4k-cut.mp4",
    thumb: "./assets/thumbs/poster_04.jpg",
    subtitle: {
      mr: "गोल्डन अवर स्पेशल हायलाइट • 4K",
      hi: "गोल्डन आवर स्पेशल हाइलाइट • 4K",
      en: "Golden Hour Special Highlight • 4K"
    }
  },
  {
    id: "krutika-kartik-teaser",
    title: "Krutika & Kartik",
    category: "Teaser",
    duration: "01:17",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/krutika-kartik-teaser.mp4",
    thumb: "./assets/thumbs/poster_16.jpg",
    subtitle: {
      mr: "उत्सव आणि आनंदाचा वेडिंग टीझर",
      hi: "उत्सव और खुशियों का वेडिंग टीज़र",
      en: "Joyful Celebration Wedding Teaser"
    }
  },
  {
    id: "supriya-sushant-prewedding",
    title: "Supriya & Sushant",
    category: "Prewedding",
    duration: "03:11",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/supriya-sushant-prewedding.mp4",
    thumb: "./assets/thumbs/poster_06.jpg",
    subtitle: {
      mr: "मान्सून प्री-वेडिंग साँग एडिट",
      hi: "मानसून प्री-वेडिंग सॉन्ग एडिट",
      en: "Monsoon Pre-Wedding Song Edit"
    }
  },
  {
    id: "pranav-saloni-prewedding",
    title: "Pranav & Saloni",
    category: "Prewedding",
    duration: "01:32",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/pranav-saloni-prewedding.mp4",
    thumb: "./assets/thumbs/poster_05.jpg",
    subtitle: {
      mr: "सिनेमॅटिक प्री-वेडिंग साँग कट",
      hi: "सिनेमैटिक प्री-वेडिंग सॉन्ग कट",
      en: "Cinematic Pre-Wedding Song Cut"
    }
  },
  {
    id: "tejaswi-sushant-reel",
    title: "Tejaswi & Sushant",
    category: "Reels",
    duration: "01:14",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/tejaswi-sushant-reel.mp4",
    thumb: "./assets/thumbs/poster_11.jpg",
    subtitle: {
      mr: "क्लासिक वेडिंग स्टोरी रील",
      hi: "क्लासिक वेडिंग स्टोरी रील",
      en: "Classic Wedding Story Reel"
    }
  },
  {
    id: "sudesh-purva-reel",
    title: "Sudesh & Purva",
    category: "Reels",
    duration: "00:55",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/sudesh-purva-reel.mp4",
    thumb: "./assets/thumbs/poster_12.jpg",
    subtitle: {
      mr: "ट्रॅडिशनल स्टाईल वेडिंग रील",
      hi: "ट्रेडिशनल स्टाइल वेडिंग रील",
      en: "Traditional Style Wedding Reel"
    }
  },
  {
    id: "surdas-dipika-reel",
    title: "Surdas & Dipika",
    category: "Reels",
    duration: "01:05",
    resolution: "HD",
    ratio: "16:9",
    isSquare: false,
    src: "./assets/videos/surdas-dipika-reel.mp4",
    thumb: "./assets/thumbs/poster_13.jpg",
    subtitle: {
      mr: "मराठमोळ्या अंदाजातील वेडिंग रील",
      hi: "ट्रेडिशनल वेडिंग मोमेंट रील",
      en: "Maharashtrian Wedding Story Reel"
    }
  }
];

const UI_COPY = {
  mr: {
    nav: {
      work: "कामे",
      services: "सेवा",
      about: "आमच्याबद्दल",
      process: "प्रक्रिया",
      contact: "संपर्क",
      whatsappBtn: "WhatsApp करा"
    },
    hero: {
      eyebrow: "स्थापना २००८ • कोल्हापूर",
      titleStart: "प्रत्येक आठवण, बनवा ",
      titleAccent: "सिनेमॅटिक",
      tagline: "We can make it happen !",
      sub: "वेडिंग फिल्म्स, सिनेमॅटिक टीझर्स, हायलाइट्स, कमर्शियल व्हिडिओज आणि सोशल मीडिया रील्ससाठी कोल्हापूरमधील विश्वासू व्हिडिओ एडिटिंग स्टुडिओ.",
      ctaWork: "कामे पहा (17 व्हिडिओ)",
      ctaWhatsapp: "WhatsApp वर बोला",
      meta1: "20+ वर्षांचा अनुभव",
      meta2: "15,000+ प्रोजेक्ट्स",
      meta3: "मराठी व हिन्दी सेवा"
    },
    stats: [
      { num: "20", plus: "+", label: "वर्षांचा अनुभव", note: "२००८ पासून सातत्यपूर्ण सेवा" },
      { num: "15,000", plus: "+", label: "पूर्ण प्रोजेक्ट्स", note: "लग्न, प्री-वेडिंग व कमर्शियल" },
      { num: "4K", plus: "", label: "सिनेमॅटिक क्वालिटी", note: "प्रीमियम कलर ग्रेडिंगसह" },
      { num: "2008", plus: "", label: "स्थापना वर्ष", note: "कोल्हापूर, महाराष्ट्र" }
    ],
    work: {
      kicker: "पोर्टफोलिओ",
      title: "आमची निवडक कामे",
      desc: "प्रत्येक व्हिडिओवर क्लिक करा आणि पूर्ण आवाजासह व उच्च गुणवत्तेत पहा.",
      noteText: "कमर्शियल आणि ब्रँड प्रमोशनल व्हिडिओजचे सॅम्पल्स मागणीवरून WhatsApp वर शेअर केले जातील.",
      noteBtn: "कमर्शियल सॅम्पल्स मागा",
      allLabel: "सर्व"
    },
    categories: {
      All: "सर्व",
      Teaser: "टीझर",
      Highlight: "हायलाइट्स",
      Reels: "रील्स",
      Prewedding: "प्री-वेडिंग",
      "Full Film": "फुल फिल्म"
    },
    services: {
      kicker: "आमच्या सेवा",
      title: "आम्ही काय बनवतो?",
      desc: "रॉ फुटेजपासून अंतिम सिनेमॅटिक डिलिव्हरीपर्यंत — लग्नसमारंभ, क्रिएटर्स आणि व्यवसायांसाठी संपूर्ण एडिटिंग सेवा.",
      viewWork: "सॅम्पल्स पहा",
      enquire: "चौकशी करा",
      items: [
        {
          cat: "Reels",
          title: "Wedding Reels",
          desc: "Instagram व WhatsApp साठी आकर्षक, बीट-सिंक केलेले व व्हायरल होणारे शॉर्ट वेडिंग रील्स."
        },
        {
          cat: "Teaser",
          title: "Teaser",
          desc: "पाहुणे आणि कुटुंबीयांना पहिल्याच नजरेत भुरळ पाडणारे ६०–९० सेकंदांचे सिनेमॅटिक टीझर्स."
        },
        {
          cat: "Highlight",
          title: "Highlights",
          desc: "संपूर्ण लग्नसमारंभातील सर्वोत्तम भावना, विधी आणि उत्साह ३–५ मिनिटांत गुंफणारे हायलाइट्स."
        },
        {
          cat: "Full Film",
          title: "Full Film",
          desc: "प्रत्येक विधी, संवाद आणि आठवण जपून केलेली स्वच्छ, नेटकी संपूर्ण वेडिंग फिल्म एडिट."
        },
        {
          cat: "Commercial",
          title: "Commercial",
          desc: "व्यवसाय, शोरूम, प्रॉडक्ट लॉन्च आणि जाहिरातींसाठी प्रभावी व व्यावसायिक प्रोमो व्हिडिओज."
        },
        {
          cat: "Prewedding",
          title: "Prewedding",
          desc: "गाण्याच्या लयीवर, मऊ कलर ग्रेडिंग आणि रोमँटिक स्टोरीटेलिंगसह प्री-वेडिंग फिल्म्स."
        }
      ]
    },
    about: {
      kicker: "आमच्याबद्दल",
      title: "२००८ पासून विश्वासाची व दर्जाची परंपरा",
      text: "२००८ मध्ये स्थापन झालेला 'हर्ष ग्राफिक्स अँड व्हिडिओ' हा कोल्हापूरमधील एक व्यावसायिक व्हिडिओ एडिटिंग स्टुडिओ आहे. वेडिंग फिल्म्स, सिनेमॅटिक टीझर्स, हायलाइट्स, कमर्शियल व्हिडिओज आणि सोशल मीडिया कंटेंटमध्ये आमचे विशेष प्राविण्य आहे. सर्जनशीलता, गुणवत्ता आणि ग्राहकांचे समाधान हे आमच्या प्रत्येक कामाचे केंद्रस्थान आहे.",
      values: ["सर्जनशीलता", "उच्च गुणवत्ता", "ग्राहक समाधान"],
      swLabel: "आम्ही वापरत असलेले प्रोफेशनल सॉफ्टवेअर"
    },
    process: {
      kicker: "कामाची पद्धत",
      title: "सोपी व पारदर्शक प्रक्रिया",
      steps: [
        { num: "01", title: "फुटेज व कल्पना शेअर करा", desc: "Google Drive, हार्ड डिस्क किंवा WhatsApp द्वारे तुमचे फुटेज आणि आवडीची गाणी पाठवा." },
        { num: "02", title: "क्रिएटिव्ह एडिटिंग", desc: "कथेची निवड, म्युझिक सिंक, साऊंड डिझाइन आणि प्रीमियम कलर ग्रेडिंग." },
        { num: "03", title: "प्रीव्ह्यू व बदल", desc: "तुम्ही आरामात पाहून काही बदल हवे असल्यास लगेच अपडेट करून घेतो." },
        { num: "04", title: "अंतिम 4K/HD डिलिव्हरी", desc: "वेळेवर, सोशल मीडिया व टीव्ही स्क्रीनसाठी तयार फायनल आउटपुट." }
      ]
    },
    contact: {
      kicker: "संपर्क साधा",
      title: "तुमचा पुढचा व्हिडिओ आजच सुरू करूया!",
      sub: "कोटेशन, बुकिंग किंवा प्रोजेक्टबद्दल बोलायचे असल्यास थेट WhatsApp, कॉल किंवा ईमेल करा.",
      waLabel: "WhatsApp बुकिंग",
      phoneLabel: "थेट कॉल",
      mailLabel: "ईमेल",
      addressLabel: "ऑफिस पत्ता",
      ctaWa: "WhatsApp वर मेसेज करा",
      copyBtn: "संपर्क कॉपी करा",
      langNote: "संवाद भाषा: मराठी • हिन्दी • English",
      socialLabel: "सोशल मीडियावर फॉलो करा",
      toastCopied: "संपर्क माहिती कॉपी झाली!"
    },
    modal: {
      prev: "← मागील",
      next: "पुढील →",
      bookSimilar: "याप्रमाणे एडिट हवे आहे?",
      close: "बंद करा"
    },
    footer: {
      copy: "© 2008–2026 Harsh Graphics & Video, Kolhapur. सर्व हक्क राखीव."
    },
    waDefaultMsg: "नमस्कार Harsh Graphics & Video! मला व्हिडिओ एडिटिंग प्रोजेक्टबद्दल चौकशी करायची आहे."
  },

  hi: {
    nav: {
      work: "कार्य",
      services: "सेवाएँ",
      about: "हमारे बारे में",
      process: "प्रक्रिया",
      contact: "संपर्क",
      whatsappBtn: "WhatsApp करें"
    },
    hero: {
      eyebrow: "स्थापना 2008 • कोल्हापुर",
      titleStart: "हर याद को बनाएं ",
      titleAccent: "सिनेमैटिक",
      tagline: "We can make it happen !",
      sub: "वेडिंग फिल्म्स, सिनेमैटिक टीज़र, हाइलाइट्स, कमर्शियल वीडियो और सोशल मीडिया रील्स के लिए कोल्हापुर का भरोसेमंद वीडियो एडिटिंग स्टूडियो।",
      ctaWork: "कार्य देखें (17 वीडियो)",
      ctaWhatsapp: "WhatsApp पर बात करें",
      meta1: "20+ वर्षों का अनुभव",
      meta2: "15,000+ प्रोजेक्ट्स",
      meta3: "मराठी व हिन्दी सेवा"
    },
    stats: [
      { num: "20", plus: "+", label: "वर्षों का अनुभव", note: "2008 से निरंतर सेवा" },
      { num: "15,000", plus: "+", label: "पूर्ण प्रोजेक्ट्स", note: "वेडिंग, प्री-वेडिंग व कमर्शियल" },
      { num: "4K", plus: "", label: "सिनेमैटिक क्वालिटी", note: "प्रीमियम कलर ग्रेडिंग सहित" },
      { num: "2008", plus: "", label: "स्थापना वर्ष", note: "कोल्हापुर, महाराष्ट्र" }
    ],
    work: {
      kicker: "पोर्टफोलियो",
      title: "हमारे चुनिंदा कार्य",
      desc: "किसी भी वीडियो पर क्लिक करें और पूरी आवाज़ व उच्च गुणवत्ता में देखें।",
      noteText: "कमर्शियल और ब्रांड प्रमोशनल वीडियो के सैंपल अनुरोध पर WhatsApp पर साझा किए जाते हैं।",
      noteBtn: "कमर्शियल सैंपल मांगें",
      allLabel: "सभी"
    },
    categories: {
      All: "सभी",
      Teaser: "टीज़र",
      Highlight: "हाइलाइट्स",
      Reels: "रील्स",
      Prewedding: "प्री-वेडिंग",
      "Full Film": "फुल फिल्म"
    },
    services: {
      kicker: "हमारी सेवाएँ",
      title: "हम क्या तैयार करते हैं?",
      desc: "रॉ फुटेज से लेकर अंतिम सिनेमैटिक डिलीवरी तक — शादी, क्रिएटर्स और व्यवसायों के लिए संपूर्ण एडिटिंग सेवा।",
      viewWork: "सैंपल देखें",
      enquire: "पूछताछ करें",
      items: [
        {
          cat: "Reels",
          title: "Wedding Reels",
          desc: "Instagram और WhatsApp के लिए आकर्षक, बीट-सिंक और शेयर-रेडी शॉर्ट वेडिंग रील्स।"
        },
        {
          cat: "Teaser",
          title: "Teaser",
          desc: "पहली ही झलक में दिल जीत लेने वाले 60–90 सेकंड के सिनेमैटिक वेडिंग टीज़र।"
        },
        {
          cat: "Highlight",
          title: "Highlights",
          desc: "पूरी शादी के सबसे खूबसूरत पल, रस्में और उत्साह को 3–5 मिनट में पिरोने वाले हाइलाइट्स।"
        },
        {
          cat: "Full Film",
          title: "Full Film",
          desc: "हर रस्म, हर आवाज़ और याद को सँजोकर की गई साफ-सुथरी संपूर्ण वेडिंग फिल्म एडिट।"
        },
        {
          cat: "Commercial",
          title: "Commercial",
          desc: "बिज़नेस, शोरूम, प्रोडक्ट लॉन्च और विज्ञापनों के लिए प्रभावशाली प्रोमोशनल वीडियो।"
        },
        {
          cat: "Prewedding",
          title: "Prewedding",
          desc: "गीत की लय, सॉफ्ट कलर ग्रेडिंग और रोमांटिक स्टोरीटेलिंग वाली प्री-वेडिंग फिल्म्स।"
        }
      ]
    },
    about: {
      kicker: "हमारे बारे में",
      title: "2008 से भरोसे और गुणवत्ता की पहचान",
      text: "2008 में स्थापित, 'हर्ष ग्राफिक्स एंड वीडियो' कोल्हापुर स्थित एक प्रोफेशनल वीडियो एडिटिंग स्टूडियो है, जो वेडिंग फिल्म्स, सिनेमैटिक टीज़र, हाइलाइट्स, कमर्शियल वीडियो और सोशल मीडिया कंटेंट में विशेषज्ञता रखता है। रचनात्मकता, गुणवत्ता और ग्राहक संतुष्टि हमारे हर काम के केंद्र में हैं।",
      values: ["रचनात्मकता", "उच्च गुणवत्ता", "ग्राहक संतुष्टि"],
      swLabel: "हम जिन प्रोफेशनल सॉफ्टवेयर का उपयोग करते हैं"
    },
    process: {
      kicker: "काम करने का तरीका",
      title: "सरल और पारदर्शी प्रक्रिया",
      steps: [
        { num: "01", title: "फुटेज व आइडिया भेजें", desc: "Google Drive, हार्ड डिस्क या WhatsApp द्वारा अपना फुटेज और पसंद के गीत साझा करें।" },
        { num: "02", title: "क्रिएटिव एडिटिंग", desc: "स्टोरी सेलेक्शन, म्यूज़िक सिंक, साउंड डिज़ाइन और प्रीमियम कलर ग्रेडिंग।" },
        { num: "03", title: "प्रीव्यू व बदलाव", desc: "समीक्षा करें और किसी भी आवश्यक सुधार को तुरंत अपडेट करवाएँ।" },
        { num: "04", title: "अंतिम 4K/HD डिलीवरी", desc: "समय पर, सोशल मीडिया और बड़ी स्क्रीन के लिए तैयार फाइनल आउटपुट।" }
      ]
    },
    contact: {
      kicker: "संपर्क करें",
      title: "आइए आपका अगला वीडियो बनाते हैं!",
      sub: "कोटेशन, बुकिंग या किसी भी प्रोजेक्ट जानकारी के लिए सीधे WhatsApp, कॉल या ईमेल करें।",
      waLabel: "WhatsApp बुकिंग",
      phoneLabel: "सीधी कॉल",
      mailLabel: "ईमेल",
      addressLabel: "ऑफिस का पता",
      ctaWa: "WhatsApp पर मैसेज करें",
      copyBtn: "संपर्क कॉपी करें",
      langNote: "संवाद भाषा: मराठी • हिन्दी • English",
      socialLabel: "सोशल मीडिया पर फॉलो करें",
      toastCopied: "संपर्क जानकारी कॉपी हो गई!"
    },
    modal: {
      prev: "← पिछला",
      next: "अगला →",
      bookSimilar: "ऐसा एडिट चाहिए?",
      close: "बंद करें"
    },
    footer: {
      copy: "© 2008–2026 Harsh Graphics & Video, Kolhapur. सर्वाधिकार सुरक्षित।"
    },
    waDefaultMsg: "नमस्ते Harsh Graphics & Video! मुझे वीडियो एडिटिंग प्रोजेक्ट के बारे में जानकारी चाहिए।"
  },

  en: {
    nav: {
      work: "Work",
      services: "Services",
      about: "About",
      process: "Process",
      contact: "Contact",
      whatsappBtn: "WhatsApp Us"
    },
    hero: {
      eyebrow: "Est. 2008 • Kolhapur",
      titleStart: "Every Moment, Cut to ",
      titleAccent: "Cinema",
      tagline: "We can make it happen !",
      sub: "A professional video editing lab in Kolhapur crafting wedding films, cinematic teasers, highlights, commercial videos, and social media reels.",
      ctaWork: "Explore Work (17 Videos)",
      ctaWhatsapp: "Chat on WhatsApp",
      meta1: "20+ Years Experience",
      meta2: "15,000+ Projects",
      meta3: "Marathi & Hindi"
    },
    stats: [
      { num: "20", plus: "+", label: "Years Experience", note: "Editing since 2008" },
      { num: "15,000", plus: "+", label: "Projects Delivered", note: "Weddings, Reels & Ads" },
      { num: "4K", plus: "", label: "Cinematic Quality", note: "Graded & Sound Designed" },
      { num: "2008", plus: "", label: "Established", note: "Kolhapur, Maharashtra" }
    ],
    work: {
      kicker: "Portfolio",
      title: "Selected Works",
      desc: "Click any film to watch in full quality with audio — covering 16:9 widescreen, 5:4, and 1:1 social edits.",
      noteText: "Commercial & brand promotional samples are shared directly on WhatsApp upon request.",
      noteBtn: "Request Commercial Reel",
      allLabel: "All"
    },
    categories: {
      All: "All",
      Teaser: "Teaser",
      Highlight: "Highlights",
      Reels: "Reels",
      Prewedding: "Prewedding",
      "Full Film": "Full Film"
    },
    services: {
      kicker: "Services",
      title: "What We Craft",
      desc: "From raw camera cards to finished cinematic masters — tailored for weddings, creators, and growing brands.",
      viewWork: "See samples",
      enquire: "Enquire now",
      items: [
        {
          cat: "Reels",
          title: "Wedding Reels",
          desc: "Crisp, beat-synced short edits built for Instagram, WhatsApp Status, and effortless sharing."
        },
        {
          cat: "Teaser",
          title: "Teaser",
          desc: "High-impact 60–90 second cinematic openers designed to hook family and friends instantly."
        },
        {
          cat: "Highlight",
          title: "Highlights",
          desc: "The emotion, rituals, and energy of the entire wedding distilled into a timeless 3–5 minute film."
        },
        {
          cat: "Full Film",
          title: "Full Film",
          desc: "Cleanly structured complete wedding film edits that preserve every ritual and heartfelt moment."
        },
        {
          cat: "Commercial",
          title: "Commercial",
          desc: "Sharp promotional edits for showrooms, product launches, events, and business campaigns."
        },
        {
          cat: "Prewedding",
          title: "Prewedding",
          desc: "Story-driven pre-wedding music videos with soft color grading and smooth pacing."
        }
      ]
    },
    about: {
      kicker: "About Us",
      title: "Crafting Timeless Films Since 2008",
      text: "Established in 2008, Harsh Graphics & Video is a professional video editing studio based in Kolhapur, specializing in wedding films, cinematic teasers, highlights, commercial videos, and social media content. Creativity, quality, and client satisfaction are at the heart of everything we do.",
      values: ["Creativity", "Quality", "Client Satisfaction"],
      swLabel: "Industry-Standard Editing Suite"
    },
    process: {
      kicker: "How We Work",
      title: "Simple, Reliable Workflow",
      steps: [
        { num: "01", title: "Share Footage & Brief", desc: "Send raw clips via Drive, hard drive, or WhatsApp along with your preferred music." },
        { num: "02", title: "Creative Edit", desc: "Thoughtful storytelling, beat-synced cuts, sound design, and cinematic color grading." },
        { num: "03", title: "Review & Refine", desc: "Preview your cut comfortably and share tweaks — we polish every detail with you." },
        { num: "04", title: "Final 4K/HD Delivery", desc: "On-time masters ready for TV screens, YouTube, Instagram, and WhatsApp." }
      ]
    },
    contact: {
      kicker: "Get in Touch",
      title: "Let's Make Your Next Film Happen",
      sub: "Reach out directly on WhatsApp, phone, or email for bookings, sample requests, and quotes.",
      waLabel: "WhatsApp Booking",
      phoneLabel: "Call Directly",
      mailLabel: "Email",
      addressLabel: "Office Address",
      ctaWa: "Message on WhatsApp",
      copyBtn: "Copy Contact Info",
      langNote: "We speak: Marathi • Hindi • English",
      socialLabel: "Follow Us On Social Media",
      toastCopied: "Contact details copied!"
    },
    modal: {
      prev: "← Prev",
      next: "Next →",
      bookSimilar: "Book Similar Edit",
      close: "Close"
    },
    footer: {
      copy: "© 2008–2026 Harsh Graphics & Video, Kolhapur. All rights reserved."
    },
    waDefaultMsg: "Hello Harsh Graphics & Video! I'd like to enquire about a video editing project."
  }
};
