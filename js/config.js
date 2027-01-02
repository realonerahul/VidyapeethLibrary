// =========================================================================
// Vidyapeeth Digital Library — Single Source of Truth Configuration
// Owner (Rahul Rajbhar) can edit numbers, sheet links, UPI, or slides here.
// =========================================================================
window.VP_CONFIG = {
  siteUrl: "https://realonerahul.github.io/VidyapeethLibrary/",
  whatsappNumber: "917355407462",
  phoneDisplay: "+91 73554 07462",
  autoSlideMs: 4500,

  // Optional: Enter your real UPI ID (e.g. "7355407462@ybl") to show Pay-via-UPI box.
  // Leave empty ("") to keep it hidden.
  upiId: "",
  upiPayeeName: "Vidyapeeth Digital Library",

  // Live Google Sheet CSV for REAL CYBER CAFE exams & yojna (existing sheet)
  cyberExamsSheetCsvUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSF8ZpKkbd5916eKRIdPiTjeVBJDR9V10RBDcpES60fTG4oJLQc8GRXeyl4Uaxi9pQ-nzPDipwV5XE0/pub?gid=0&single=true&output=csv",

  // Optional: Publish a Google Sheet tab with columns: seat,morning,evening,night
  // Values: available | booked | reserved. Leave "" for sample layout preview.
  seatsSheetCsvUrl: "",

  // Library shift schedule in 24-hour IST minutes
  shifts: [
    { key: "morning", startMin: 7 * 60 + 30, endMin: 13 * 60 + 30, labelEn: "Morning Shift", labelHi: "सुबह की शिफ्ट", time: "07:30 AM – 01:30 PM" },
    { key: "evening", startMin: 13 * 60 + 30, endMin: 19 * 60 + 30, labelEn: "Evening Shift", labelHi: "शाम की शिफ्ट", time: "01:30 PM – 07:30 PM" },
    { key: "night",   startMin: 19 * 60 + 30, endMin: 24 * 60,      labelEn: "Night Shift",   labelHi: "रात की शिफ्ट",   time: "07:30 PM – 12:00 AM" }
  ],

  // Transparent service list for REAL CYBER CAFE (only confirmed rates hardcoded; rest confirm at desk)
  cyberRates: [
    { serviceEn: "Govt Exam / Scholarship / OTR Form", serviceHi: "सरकारी एग्जाम / स्कॉलरशिप / OTR फॉर्म", inclEn: "Form filling, photo/sign resize & final printout", inclHi: "फॉर्म भरना, फोटो/साइन रिसाइज़ व फाइनल प्रिंटआउट", priceEn: "₹100 / Form", priceHi: "₹100 / फॉर्म" },
    { serviceEn: "Sarkari Yojna & e-KYC Registration", serviceHi: "सरकारी योजना व e-KYC रजिस्ट्रेशन", inclEn: "PM Kisan, Ayushman, e-Shram, Family ID, Surya Ghar", inclHi: "PM Kisan, आयुष्मान, ई-श्रम, फैमिली ID, सूर्य घर", priceEn: "₹100 / Form", priceHi: "₹100 / फॉर्म" },
    { serviceEn: "Admit Card / Result Download & Print", serviceHi: "एडमिट कार्ड / रिजल्ट डाउनलोड व प्रिंट", inclEn: "City slip, e-call letter & printout support", inclHi: "सिटी स्लिप, एडमिट कार्ड व प्रिंटआउट सहायता", priceEn: "Confirm at Desk", priceHi: "डेस्क पर पूछें" },
    { serviceEn: "Caste / Income / Domicile Certificate", serviceHi: "जाति / आय / निवास प्रमाणपत्र", inclEn: "e-District UP online application & tracking", inclHi: "ई-डिस्ट्रिक्ट UP ऑनलाइन आवेदन व ट्रैकिंग", priceEn: "Confirm at Desk", priceHi: "डेस्क पर पूछें" },
    { serviceEn: "B/W Print, Colour Print, Scan & Lamination", serviceHi: "प्रिंटआउट, स्कैन व लेमिनेशन", inclEn: "Available inside the library office desk", inclHi: "लाइब्रेरी ऑफिस डेस्क पर उपलब्ध", priceEn: "Confirm at Desk", priceHi: "डेस्क पर पूछें" }
  ],

  // Standard general-category age limits (approx. — always verify official notice)
  ageRules: [
    { exam: "SSC GD Constable",      min: 18, maxUR: 23, relaxOBC: 3, relaxSCST: 5, noteEn: "10th Pass • Approx. standard rule", noteHi: "10वीं पास • अनुमानित नियम" },
    { exam: "UP Police Constable",   min: 18, maxUR: 25, relaxOBC: 5, relaxSCST: 5, noteEn: "12th Pass • State rules vary by drive", noteHi: "12वीं पास • भर्ती अनुसार बदल सकता है" },
    { exam: "SSC CHSL (10+2)",       min: 18, maxUR: 27, relaxOBC: 3, relaxSCST: 5, noteEn: "12th Pass • Central rules", noteHi: "12वीं पास • केंद्रीय नियम" },
    { exam: "SSC CGL",               min: 18, maxUR: 32, relaxOBC: 3, relaxSCST: 5, noteEn: "Graduate • Post-wise 27/30/32 yrs", noteHi: "स्नातक • पद अनुसार 27/30/32 वर्ष" },
    { exam: "UPSC Civil Services",   min: 21, maxUR: 32, relaxOBC: 3, relaxSCST: 5, noteEn: "Graduate • Standard CSE limit", noteHi: "स्नातक • सामान्य CSE सीमा" },
    { exam: "UPSSSC PET",            min: 18, maxUR: 40, relaxOBC: 5, relaxSCST: 5, noteEn: "10th Pass • UP Group-C eligibility", noteHi: "10वीं पास • UP Group-C परीक्षा" }
  ],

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
      catEn: "03 • Office & Form Desk", catHi: "03 • ऑफिस व फॉर्म डेस्क",
      titleEn: "CCTV-Monitored Office & Online Form Desk",
      titleHi: "CCTV निगरानी में ऑफिस और ऑनलाइन फॉर्म डेस्क",
      descEn: "Dedicated desk for student support and REAL CYBER CAFE exam form filling (SSC, UP Police, OTR & Scholarships).",
      descHi: "CCTV निगरानी में छात्र सहायता और REAL CYBER CAFE फॉर्म डेस्क — SSC, UP Police, OTR व स्कॉलरशिप के लिए।"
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

  // Fallback Exams & Govt Yojna List (used until Google Sheet CSV responds)
  defaultCyberItems: [
    {
      name: "SSC CGL 2026-27 Online Form",
      category: "Form",
      eligibility: "Graduation in any stream",
      lastDate: "25 Jan 2027",
      documents: "Aadhaar Card, Graduation Marksheet, Live Photo, Signature",
      startDate: "26 Dec 2026",
      ageLimit: "18 – 32 Years (Relaxation as per SSC rules)",
      fees: "Gen/OBC/EWS: ₹100 | SC/ST/Female: ₹0 (+ ₹100 Cyber Desk)",
      fullDetails: "Combined Graduate Level (CGL) recruitment for Group B & Group C central government posts like Income Tax Inspector, ASO, Auditor, and Tax Assistant.\n\nSelection Process: Tier-I CBT Exam → Tier-II CBT + Typing/DEST → Document Verification.\n\nBring your documents to REAL CYBER CAFE desk or send on WhatsApp for OTR + error-free submission.",
      officialLink: "https://ssc.gov.in"
    },
    {
      name: "UP Police Constable & SI Recruitment",
      category: "Form",
      eligibility: "12th Pass (Constable) / Graduate (SI)",
      lastDate: "15 Feb 2027",
      documents: "Aadhaar, 10th/12th Marksheet, Caste & Domicile, Photo, Sign",
      startDate: "10 Jan 2027",
      ageLimit: "18 – 25 Years (Category relaxation applicable)",
      fees: "All Categories: ₹400 (+ ₹100 Cyber Desk)",
      fullDetails: "Uttar Pradesh Police Recruitment & Promotion Board (UPPRPB) state recruitment drive.\n\nSelection Stages: Written Exam → DV/PST (Physical Standard Test) → Running (PET) → Medical.\n\nNote: UP OBC/SC/ST caste and domicile certificates must be valid and properly scanned.",
      officialLink: "https://uppbpb.gov.in"
    },
    {
      name: "PM Kisan Samman Nidhi Yojna (e-KYC & New Reg)",
      category: "Yojna",
      eligibility: "Landholding Farmer Families",
      lastDate: "Open All Year",
      documents: "Aadhaar Card, Khatauni (Land Record), Bank Passbook, Mobile",
      startDate: "Ongoing Scheme",
      ageLimit: "18+ Years (Head of landholding family)",
      fees: "Govt Fee: ₹0 (Cyber Service Charge: ₹100)",
      fullDetails: "Under PM-KISAN, eligible farmer families receive ₹6,000 per year directly into their Aadhaar-seeded bank account in three equal installments of ₹2,000.\n\nServices Available at REAL CYBER CAFE:\n• New Farmer Registration\n• Mandatory Aadhaar e-KYC & Land Seeding Check\n• Beneficiary Status & Bank DBT Issue Fix",
      officialLink: "https://pmkisan.gov.in"
    },
    {
      name: "Ayushman Bharat Golden Card (PM-JAY)",
      category: "Yojna",
      eligibility: "Ration Card (Antyodaya / 6+ Members) & 70+ Seniors",
      lastDate: "Open All Year",
      documents: "Aadhaar Card, Ration Card / Family ID, Linked Mobile",
      startDate: "Ongoing Scheme",
      ageLimit: "All Eligible Ages (70+ Universal Senior Card)",
      fees: "Govt Fee: ₹0 (Card Print & e-KYC Service: ₹100)",
      fullDetails: "Provides cashless health insurance coverage up to ₹5 Lakh per family per year in empanelled government and private hospitals across India.\n\nVisit REAL CYBER CAFE to check family eligibility, complete Aadhaar OTP/e-KYC, and download your PVC-ready Ayushman Card.",
      officialLink: "https://beneficiary.nha.gov.in"
    },
    {
      name: "UP Scholarship 2026-27 (Fresh & Renewal)",
      category: "Scholarship",
      eligibility: "Class 11-12, BA/BSc/BCom, ITI, Polytechnic & PG Students",
      lastDate: "20 Jan 2027",
      documents: "Aadhaar, Income/Caste/Domicile, Fee Receipt, Previous Marksheet, Bank Passbook",
      startDate: "Running Now",
      ageLimit: "No Age Limit (Regular Enrolled Students)",
      fees: "Govt Fee: ₹0 (Complete Form + Final Print: ₹100)",
      fullDetails: "Uttar Pradesh Social Welfare Department Post-Matric & Dashmottar Scholarship scheme for fee reimbursement and financial aid.\n\nIncludes OTR registration, Aadhaar demographic authentication, NPCI bank seeding status check, and college submission printout.",
      officialLink: "https://scholarship.up.gov.in"
    },
    {
      name: "UPSC CSE Prelims & NDA OTR Form",
      category: "Form",
      eligibility: "Graduation (CSE) / 12th Pass (NDA)",
      lastDate: "15 Feb 2027",
      documents: "Aadhaar/PAN ID, 10th Certificate, Graduation/12th Marksheet, Photo with Name & Date",
      startDate: "22 Jan 2027",
      ageLimit: "21 – 32 Years (CSE) | 16.5 – 19.5 Years (NDA)",
      fees: "Gen/OBC Male: ₹100 | SC/ST/Female: ₹0 (+ ₹100 Cyber Desk)",
      fullDetails: "Union Public Service Commission Civil Services (IAS/IPS/IFS) & National Defence Academy recruitment.\n\nWe handle UPSC OTR profile, exact pixel photo-with-date formatting, PDF ID resize, and center preference locking accurately.",
      officialLink: "https://upsconline.nic.in"
    },
    {
      name: "CM Yuva Udyami Vikas Abhiyan (UP Yojna)",
      category: "Yojna",
      eligibility: "UP Youth (8th Pass + Skill / Training Certificate)",
      lastDate: "Open Rolling",
      documents: "Aadhaar, PAN, Domicile, Educational & Skill Certificate, Project Report, Bank Details",
      startDate: "Active Scheme",
      ageLimit: "21 – 40 Years",
      fees: "Govt Fee: ₹0 (Online Application Support: ₹100)",
      fullDetails: "Uttar Pradesh Government scheme offering interest-free, collateral-free business loan up to ₹5 Lakh with 10% margin money subsidy for young entrepreneurs starting a shop, service center, or micro-unit.\n\nGet online portal registration and document formatting done smoothly at REAL CYBER CAFE.",
      officialLink: "https://msme.up.gov.in"
    },
    {
      name: "RRB NTPC Graduate & 12th Level Admit Card",
      category: "Admit Card",
      eligibility: "Registered RRB NTPC Candidates",
      lastDate: "Exam Day",
      documents: "Registration Number, Date of Birth, Valid Photo ID",
      startDate: "10 Jan 2027",
      ageLimit: "As per RRB Notification",
      fees: "Print & Download Service: ₹100 (with colour admit card & travel pass)",
      fullDetails: "Railway Recruitment Board CBT-1 Exam City Intimation Slip and E-Call Letter download.\n\nCheck your exam date, shift timing, and exam center location, plus get clear high-quality printouts right at our desk.",
      officialLink: "https://www.rrbapply.gov.in"
    },
    {
      name: "SSC GD Constable Recruitment Form",
      category: "Form",
      eligibility: "10th Pass (High School)",
      lastDate: "28 Feb 2027",
      documents: "Aadhaar Card, 10th Marksheet, Caste Certificate, Live Photo, Sign",
      startDate: "25 Jan 2027",
      ageLimit: "18 – 23 Years (OBC +3, SC/ST +5)",
      fees: "Gen/OBC/EWS: ₹100 | SC/ST/Female: ₹0 (+ ₹100 Cyber Desk)",
      fullDetails: "Recruitment for Constable (GD) in BSF, CISF, CRPF, SSB, ITBP, AR, and SSF.\n\nIncludes SSC OTR registration, smart post-preference order guidance, and confirmation slip print.",
      officialLink: "https://ssc.gov.in"
    },
    {
      name: "PM Surya Ghar Muft Bijli Yojna",
      category: "Yojna",
      eligibility: "Indian Homeowners with Valid Electricity Connection",
      lastDate: "Open All Year",
      documents: "Latest Electricity Bill, Aadhaar Card, Bank Passbook, Roof Photo",
      startDate: "Ongoing Scheme",
      ageLimit: "18+ Years (Electricity Consumer)",
      fees: "Govt Fee: ₹0 (Portal Registration: ₹100)",
      fullDetails: "Central Government rooftop solar scheme providing up to 300 units free electricity every month and direct bank subsidy up to ₹78,000 for 3 kW solar installation.\n\nComplete National Portal registration and consumer verification available at REAL CYBER CAFE.",
      officialLink: "https://pmsuryaghar.gov.in"
    },
    {
      name: "CTET January 2027 Pre-Admit Card",
      category: "Admit Card",
      eligibility: "D.El.Ed / B.Ed Appearing or Passed Applicants",
      lastDate: "18 Jan 2027",
      documents: "Application Number, Date of Birth",
      startDate: "12 Jan 2027",
      ageLimit: "No Age Limit",
      fees: "Download & Print Desk Support",
      fullDetails: "Central Teacher Eligibility Test (Paper I & Paper II) Pre-Admit Card and Exam City Slip released by CBSE.\n\nVerify your exam city, reporting time, and instructions before exam day.",
      officialLink: "https://ctet.nic.in"
    },
    {
      name: "IBPS PO Final Merit List & Scorecard",
      category: "Result",
      eligibility: "IBPS PO Mains & Interview Candidates",
      lastDate: "Check Online",
      documents: "Registration No / Roll No, Password / DOB",
      startDate: "Declared",
      ageLimit: "As per IBPS Rules",
      fees: "Result & Scorecard Printout Available",
      fullDetails: "Combined Mains and Interview provisional allotment and final scorecard for Public Sector Bank Probationary Officer recruitment.\n\nDownload your official scorecard PDF before the portal link closes.",
      officialLink: "https://www.ibps.in"
    },
    {
      name: "UPSSSC PET 2027 Online Registration",
      category: "Form",
      eligibility: "Minimum 10th Pass (High School)",
      lastDate: "10 Mar 2027",
      documents: "Aadhaar, 10th/12th Marksheet, Caste/Domicile, Photo & Hindi/English Sign",
      startDate: "05 Feb 2027",
      ageLimit: "18 – 40 Years",
      fees: "Gen/OBC: ₹185 | SC/ST: ₹95 (+ ₹100 Cyber Desk)",
      fullDetails: "Preliminary Eligibility Test (PET) is mandatory for UP Group-C vacancies like Lekhpal, VDO, Junior Assistant, and Forest Guard.\n\nGet clean photo-signature formatting and instant form verification.",
      officialLink: "https://upsssc.gov.in"
    },
    {
      name: "PM Vishwakarma Yojna (Artisan Toolkit & Loan)",
      category: "Yojna",
      eligibility: "18 Traditional Trades (Tailor, Carpenter, Barber, Mason, etc.)",
      lastDate: "Open All Year",
      documents: "Aadhaar Card, Ration Card, Bank Passbook, Mobile Number",
      startDate: "Ongoing Scheme",
      ageLimit: "18+ Years",
      fees: "Govt Fee: ₹0 (Registration Guidance: ₹100)",
      fullDetails: "Central Government scheme offering skill training with ₹500/day stipend, ₹15,000 e-voucher for modern toolkit, PM Vishwakarma ID certificate, and low-interest business loan up to ₹3 Lakh at 5% interest.",
      officialLink: "https://pmvishwakarma.gov.in"
    },
    {
      name: "SSC CHSL (10+2) Recruitment Form",
      category: "Form",
      eligibility: "12th Pass from Recognized Board",
      lastDate: "22 Mar 2027",
      documents: "Aadhaar, 10th & 12th Marksheet, Live Photo, Signature",
      startDate: "20 Feb 2027",
      ageLimit: "18 – 27 Years (Relaxation as per rules)",
      fees: "Gen/OBC/EWS: ₹100 | SC/ST/Female: ₹0 (+ ₹100 Cyber Desk)",
      fullDetails: "Combined Higher Secondary Level exam for LDC, JSA, and Data Entry Operator (DEO) vacancies across central ministries and departments.",
      officialLink: "https://ssc.gov.in"
    },
    {
      name: "e-Shram Card & UP Family ID Registration",
      category: "Yojna",
      eligibility: "Unorganized Sector Workers / UP Families",
      lastDate: "Open All Year",
      documents: "Aadhaar Card, Bank Passbook, Ration Card / Mobile",
      startDate: "Ongoing Scheme",
      ageLimit: "16 – 59 Years (e-Shram)",
      fees: "Govt Fee: ₹0 (Registration & Print: ₹100)",
      fullDetails: "Register for UAN e-Shram Card (accidental cover & welfare benefits) and Uttar Pradesh Parivar Kalyan Family ID for direct access to state schemes and scholarships.",
      officialLink: "https://eshram.gov.in"
    }
  ],

  defaultSyllabus: {
    "Maths": [
      "Number System & Simplification", "HCF & LCM", "Percentage", "Ratio & Proportion",
      "Profit, Loss & Discount", "Simple & Compound Interest", "Time & Work / Pipes & Cisterns",
      "Time, Speed, Distance & Trains", "Average & Mixture-Alligation", "Algebra & Equations",
      "Geometry & Mensuration", "Trigonometry & Data Interpretation"
    ],
    "Reasoning": [
      "Analogy & Classification", "Coding-Decoding", "Number & Alphabet Series", "Blood Relations",
      "Direction Sense", "Syllogism & Venn Diagram", "Order, Ranking & Sitting Arrangement",
      "Missing Number & Mathematical Operations", "Dice, Cube & Mirror/Water Image",
      "Calendar & Clock", "Paper Folding & Embedded Figures"
    ],
    "English": [
      "Parts of Speech & Articles", "Tenses & Subject-Verb Agreement", "Active-Passive Voice & Narration",
      "Prepositions & Conjunctions", "Error Spotting & Sentence Improvement", "Synonyms & Antonyms",
      "One-Word Substitution", "Idioms & Phrases", "Cloze Test & Reading Comprehension", "Para Jumbles (PQRS)"
    ],
    "GS / GK": [
      "Ancient, Medieval & Modern History", "Indian Polity & Constitution", "Indian & World Geography (Maps)",
      "Indian Economy & Budget Basics", "Physics (Mechanics, Light, Electricity)",
      "Chemistry (Acids, Metals, Daily Life)", "Biology (Human Body, Diseases, Nutrition)",
      "Static GK (Awards, Books, Dance, Sports)", "Current Affairs (Last 6 Months)"
    ],
    "UP GK & Hindi": [
      "UP History, Art & Culture", "UP Geography, Rivers & Districts", "UP Welfare Schemes & Budget",
      "Hindi Varnamala & Sandhi", "Samas, Tatsam-Tadbhav & Upsarg-Pratyay",
      "Paryayvachi, Vilom & Vakya Shuddhi", "Muhavare & Lokoktiyan", "Ras, Chhand, Alankar & Sahitya"
    ]
  }
};
