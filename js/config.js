// =========================================================================
// Vidyapeeth Digital Library — Configuration
// Owner (Rahul Rajbhar) can update phone, UPI, slides, or partner link here.
// =========================================================================
window.VP_CONFIG = {
  siteUrl: "https://realonerahul.github.io/VidyapeethLibrary/",
  whatsappNumber: "917355407462",
  phoneDisplay: "+91 73554 07462",
  autoSlideMs: 4500,

  // Separate Partner Website Link (Exam Updates Portal + REAL CYBER CAFE).
  // Paste the live URL here once that separate website is published.
  // While empty (""), the portal button shows a helpful launching-soon notice.
  cyberPortalUrl: "",
  cyberWhatsappNumber: "917355407462",

  // Optional: Enter your real UPI ID (e.g. "7355407462@ybl") to show Pay-via-UPI box.
  // Leave empty ("") to keep it hidden.
  upiId: "",
  upiPayeeName: "Vidyapeeth Digital Library",

  // Campus Tour Slides (WebP optimized with automatic JPG fallback)
  campusSlides: [
    {
      webp: "photos/1.webp", fallback: "photos/1.jpg",
      catEn: "01 • Main Entrance", catHi: "01 • मुख्य प्रवेश द्वार",
      titleEn: "Vidyapeeth Digital Library – Main Entrance",
      titleHi: "विद्यापीठ डिजिटल लाइब्रेरी – मुख्य प्रवेश द्वार",
      descEn: "Well-lit, clean staircase entry with greenery and glass door leading straight into the study campus.",
      descHi: "साफ-सुथरी सीढ़ियां, अच्छी रोशनी और कांच के दरवाज़े के साथ शांत लाइब्रेरी परिसर में प्रवेश।"
    },
    {
      webp: "photos/2.webp", fallback: "photos/2.jpg",
      catEn: "02 • Reception & Water", catHi: "02 • रिसेप्शन व पानी",
      titleEn: "Reception Counter & Drinking Water Point",
      titleHi: "रिसेप्शन डेस्क और पीने के पानी की सुविधा",
      descEn: "Marble-top reception desk for admissions and seat inquiries, with chilled drinking water placed beside the entry.",
      descHi: "एडमिशन और सीट जानकारी के लिए रिसेप्शन डेस्क, और पास में ही ठंडे पीने के पानी की व्यवस्था।"
    },
    {
      webp: "photos/3.webp", fallback: "photos/3.jpg",
      catEn: "03 • Office & Support Desk", catHi: "03 • ऑफिस व सहायता डेस्क",
      titleEn: "CCTV-Monitored Office & Partner Form Desk",
      titleHi: "CCTV निगरानी में ऑफिस और पार्टनर फॉर्म डेस्क",
      descEn: "Reception support for students along with optional assistance from our partner online form desk.",
      descHi: "CCTV निगरानी में छात्र सहायता और ऑनलाइन फॉर्म सहायता के लिए अलग पार्टनर डेस्क।"
    },
    {
      webp: "photos/4.webp", fallback: "photos/4.jpg",
      catEn: "04 • Main Study Hall", catHi: "04 • मुख्य स्टडी हॉल",
      titleEn: "Air-Conditioned Study Hall & Numbered Cabins",
      titleHi: "फुल AC स्टडी हॉल और नंबर वाले केबिन",
      descEn: "Spacious AC hall with numbered partitioned desks, mesh chairs, and backlit India wall map.",
      descHi: "विशाल AC हॉल में नंबर वाले स्टडी केबिन, आरामदायक कुर्सियां और बैकलिट इंडिया मैप।"
    },
    {
      webp: "photos/5.webp", fallback: "photos/5.jpg",
      catEn: "05 • Cabins & Bookshelves", catHi: "05 • केबिन व बुकशेल्फ",
      titleEn: "Dedicated Cabins, Wall Bookshelves & Multiple ACs",
      titleHi: "पर्सनल केबिन, वॉल बुकशेल्फ और मल्टीपल AC",
      descEn: "Individual charging sockets at each desk, wall-mounted reference bookshelves, and multiple ACs.",
      descHi: "हर सीट पर पर्सनल चार्जिंग सॉकेट, दीवार पर लगे बुकशेल्फ और गर्मी से बचाव के लिए मल्टीपल AC।"
    },
    {
      webp: "photos/6.webp", fallback: "photos/6.jpg",
      catEn: "06 • Maps & Safety", catHi: "06 • नक्शे व सुरक्षा",
      titleEn: "Backlit Reference Maps, Fire Safety & First-Aid",
      titleHi: "बैकलिट नक्शे, फायर सेफ्टी और फर्स्ट-एड व्यवस्था",
      descEn: "Glowing India, UP, and World maps for GS revision alongside CCTV, first-aid box, fire alarm, and extinguisher.",
      descHi: "रिवीजन के लिए भारत, यूपी व विश्व के रोशन नक्शे, CCTV कैमरा, फर्स्ट-एड बॉक्स, फायर अलार्म व फायर एक्सटिंग्विशर।"
    },
    {
      webp: "photos/7.webp", fallback: "photos/7.jpg",
      catEn: "07 • Washroom Corridor", catHi: "07 • वॉशरूम कॉरिडोर",
      titleEn: "Separate Girls & Boys Washroom Corridor",
      titleHi: "लड़कियों और लड़कों के लिए अलग वॉशरूम कॉरिडोर",
      descEn: "Ventilated hallway with clearly separated washrooms for girls and boys.",
      descHi: "साफ-सुथरा और हवादार कॉरिडोर जहां लड़कियों और लड़कों के लिए अलग-अलग वॉशरूम हैं।"
    },
    {
      webp: "photos/8.webp", fallback: "photos/8.jpg",
      catEn: "08 • Modern Washroom", catHi: "08 • मॉडर्न वॉशरूम",
      titleEn: "Clean & Maintained Washroom",
      titleHi: "साफ और हाइजीनिक वॉशरूम",
      descEn: "Regularly cleaned tiled washroom with LED mirror, handwash, towel, dustbin, and air freshener.",
      descHi: "नियमित सफाई वाला आधुनिक वॉशरूम — मिरर, हैंडवॉश, साफ तौलिया, डस्टबिन और एयर फ्रेशनर के साथ।"
    }
  ],

  // On-demand exam syllabus presets.
  // Nothing is preloaded automatically — students either pick an exam below
  // or build their own subjects and topics from scratch.
  examSyllabi: {
    ssc_cgl: {
      labelEn: "SSC CGL",
      labelHi: "SSC CGL",
      subjects: {
        "Quantitative Aptitude": [
          "Number System & Simplification", "Percentage & Ratio", "Profit, Loss & Discount",
          "SI & CI", "Time & Work / Pipes", "Time, Speed & Distance",
          "Average & Mixture-Alligation", "Algebra & Equations", "Geometry & Mensuration",
          "Trigonometry & Heights", "Data Interpretation"
        ],
        "Reasoning": [
          "Analogy & Classification", "Series & Coding-Decoding", "Blood Relations & Direction",
          "Syllogism & Venn Diagram", "Order, Ranking & Seating", "Missing Number & Math Ops",
          "Dice, Cube & Mirror/Water Image", "Paper Folding & Embedded Figures"
        ],
        "English Comprehension": [
          "Grammar & Error Spotting", "Active-Passive & Narration", "Sentence Improvement",
          "Synonyms & Antonyms", "One-Word Substitution & Idioms", "Spelling Test",
          "Cloze Test & Comprehension", "Para Jumbles (PQRS)"
        ],
        "General Awareness": [
          "History (Ancient, Medieval, Modern)", "Indian Polity & Constitution",
          "Geography (India & World)", "Economy & Five-Year Plans",
          "Physics, Chemistry & Biology", "Static GK & Awards", "Current Affairs"
        ]
      }
    },
    ssc_chsl: {
      labelEn: "SSC CHSL (10+2)",
      labelHi: "SSC CHSL (10+2)",
      subjects: {
        "English Language": [
          "Spot the Error & Fillers", "Synonyms / Antonyms & Homonyms", "Idioms & Phrases",
          "One-Word Substitution", "Active-Passive & Direct-Indirect", "Cloze Passage & Comprehension"
        ],
        "General Intelligence": [
          "Semantic & Figural Analogy", "Number & Word Series", "Coding-Decoding",
          "Venn Diagrams & Syllogism", "Paper Folding & Space Orientation", "Problem Solving"
        ],
        "Quantitative Aptitude": [
          "Number System & Decimals", "Percentage, Ratio & Average", "Profit, Loss & Interest",
          "Time, Distance & Work", "Algebra & Linear Equations", "Geometry, Mensuration & Trig"
        ],
        "General Awareness": [
          "History & Culture", "Geography", "Indian Polity", "Economics Basics",
          "General Science", "Current Events & Static GK"
        ]
      }
    },
    ssc_gd: {
      labelEn: "SSC GD Constable",
      labelHi: "SSC GD कॉन्स्टेबल",
      subjects: {
        "Reasoning": [
          "Analogies & Similarities", "Spatial Visualization", "Coding-Decoding",
          "Number Series & Non-Verbal Series", "Arithmetical Reasoning", "Blood Relations"
        ],
        "General Knowledge": [
          "India & Neighbouring Countries", "Sports & Awards", "History & Culture",
          "Geography & Economy", "Indian Constitution", "Scientific Research & Current Affairs"
        ],
        "Elementary Maths": [
          "Number Systems & Decimals", "Percentages & Ratio", "Averages & Interest",
          "Profit & Loss / Discount", "Mensuration", "Time, Distance & Work"
        ],
        "Hindi / English": [
          "Reading Comprehension", "Fill in the Blanks", "Grammar & Error Correction",
          "Synonyms, Antonyms & Idioms (Muhavare)", "Sentence Rearrangement"
        ]
      }
    },
    up_police: {
      labelEn: "UP Police Constable",
      labelHi: "UP पुलिस कॉन्स्टेबल",
      subjects: {
        "General Knowledge & UP GK": [
          "UP History, Culture & Folk Traditions", "UP Geography, Districts & Rivers",
          "Indian History & Constitution", "Economy & Current Affairs",
          "Science & Human Rights", "Police & Internal Security Basics"
        ],
        "General Hindi": [
          "Hindi Varnamala & Sandhi", "Tatsam-Tadbhav & Paryayvachi", "Vilom & Anekarthee",
          "Samas, Upsarg & Pratyay", "Muhavare & Lokoktiyan", "Ras, Chhand, Alankar & Sahitya"
        ],
        "Numerical Ability": [
          "Number System & Simplification", "HCF & LCM", "Percentage & Profit-Loss",
          "SI & CI", "Ratio, Partnership & Average", "Time-Work & Time-Distance", "Mensuration"
        ],
        "Mental Ability & Reasoning": [
          "Analogies & Similarities", "Blood Relation & Direction Sense", "Coding-Decoding",
          "Logical Diagrams & Syllogism", "Series & Odd One Out", "Law & Order / Public Interest"
        ]
      }
    },
    upsssc_pet: {
      labelEn: "UPSSSC PET",
      labelHi: "UPSSSC PET",
      subjects: {
        "History & National Movement": [
          "Indus Valley, Vedic & Buddhism/Jainism", "Maurya, Gupta & Mughal Period",
          "British Rule & 1857 Revolt", "Freedom Struggle & Quit India Movement"
        ],
        "Geography & Economy": [
          "Rivers, Mountains & Climate of India", "World Geography Basics",
          "Indian Economy (1947–1991 & Reforms)", "GST, Agriculture & Banking"
        ],
        "Polity & General Science": [
          "Constitution Features & Fundamental Rights", "DPSP, Parliament & Panchayati Raj",
          "Elementary Physics, Chemistry & Biology"
        ],
        "Maths, Hindi & Reasoning": [
          "Percentage, Squares & Averages", "Graph & Table Interpretation (DI)",
          "Sandhi, Vilom, Paryayvachi & Gadyansh", "Calendar, Clock & Coding-Decoding"
        ],
        "General Awareness & CA": [
          "Current Affairs (National & International)", "Countries, Capitals & Days",
          "Art, Culture, Sports & Books", "UP & Indian Research Institutes"
        ]
      }
    },
    upsc_cse: {
      labelEn: "UPSC CSE Prelims",
      labelHi: "UPSC CSE प्रीलिम्स",
      subjects: {
        "History & Art/Culture": [
          "Ancient & Medieval India", "Art, Architecture & Literature", "Modern Indian Freedom Struggle"
        ],
        "Polity & Governance": [
          "Constitutional Framework & Amendments", "Parliament, Judiciary & Federalism",
          "Constitutional Bodies & Public Policy"
        ],
        "Geography & Environment": [
          "Physical & Indian Geography", "Ecology, Biodiversity & Climate Change",
          "National Parks, Acts & Conventions"
        ],
        "Economy & Sci-Tech": [
          "Macroeconomics, Budget & RBI", "Government Schemes & External Sector",
          "Space, Biotech, Defence & Emerging Tech"
        ],
        "CSAT (Paper II)": [
          "Reading Comprehension Passages", "Logical Reasoning & Analytical Ability",
          "Basic Numeracy & Data Interpretation"
        ]
      }
    },
    rrb_ntpc: {
      labelEn: "RRB NTPC",
      labelHi: "RRB NTPC",
      subjects: {
        "Mathematics": [
          "Number System & Fractions", "LCM/HCF & Percentage", "Ratio & Mensuration",
          "Time & Work / Pipes", "Time, Distance & Trains", "SI/CI & Profit-Loss",
          "Basic Algebra, Geometry & Trigonometry"
        ],
        "General Intelligence & Reasoning": [
          "Analogies & Series", "Coding-Decoding & Math Ops", "Syllogism & Venn Diagram",
          "Jumbling & Data Sufficiency", "Statement-Conclusion & Course of Action", "Puzzles & Maps"
        ],
        "General Awareness": [
          "Current Events of National Importance", "Indian History & Freedom Struggle",
          "Physical & Social Geography", "Indian Polity & Economy",
          "Life Sciences, Physics & Chemistry (10th level)", "Computer Basics & Railways GK"
        ]
      }
    }
  }
};
