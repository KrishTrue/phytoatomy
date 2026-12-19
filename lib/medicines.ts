export type MedicineCategory =
  | "All"
  | "Digestion"
  | "Heart & BP"
  | "Respiratory"
  | "Women's Health"
  | "Immunity & Care"
  | "Detox & Balance";

export type MedicineStatus = "bestseller" | "popular" | "new-formula";

export interface MedicineIngredient {
  name: string;
  amount: string;
}

export interface Medicine {
  id: string;
  code: string;
  name: string;
  focus: string;
  category: Exclude<MedicineCategory, "All">;
  packSize: string;
  price: number;
  image: string;
  imageAlt: string;
  summary: string;
  dosage: string;
  status?: MedicineStatus;
  statusLabel?: string;
  ingredients: MedicineIngredient[];
}

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  "All",
  "Digestion",
  "Heart & BP",
  "Respiratory",
  "Women's Health",
  "Immunity & Care",
  "Detox & Balance",
];

/**
 * Other Phyto Signature Ayurvedic formulations from /public/assets.
 * Chandraprabha Vati is featured in the Hero section above.
 */
export const MEDICINES: Medicine[] = [
  {
    id: "raktchaap-sthayu-vati",
    code: "BP-01",
    name: "Raktchaap Sthayu Vati",
    focus: "High BP",
    category: "Heart & BP",
    packSize: "60 Vati",
    price: 28,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.55.jpeg",
    imageAlt:
      "Phyto Signature Raktchaap Sthayu Vati Ayurvedic formulation for high blood pressure",
    summary:
      "Supports healthy blood pressure levels, cardiovascular wellness, and calm relaxation.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    status: "bestseller",
    statusLabel: "Bestseller",
    ingredients: [
      { name: "Moti Pishti", amount: "200 mg" },
      { name: "Sarpagandha", amount: "200 mg" },
      { name: "Sarpagandha Extract", amount: "100 mg" },
    ],
  },
  {
    id: "agnibal-vati",
    code: "AG-02",
    name: "Agnibal Vati",
    focus: "Digestion",
    category: "Digestion",
    packSize: "60 Vati",
    price: 24,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.56 (2).jpeg",
    imageAlt:
      "Phyto Signature Agnibal Vati Ayurvedic formulation for digestive wellness",
    summary:
      "Supports healthy digestion, eases gas and bloating, and promotes inner balance.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    status: "bestseller",
    statusLabel: "Bestseller",
    ingredients: [
      { name: "Ajwain", amount: "75 mg" },
      { name: "Saunf", amount: "60 mg" },
      { name: "Jeera", amount: "50 mg" },
      { name: "Hing", amount: "40 mg" },
      { name: "Sendha Namak", amount: "40 mg" },
      { name: "Pudina", amount: "40 mg" },
      { name: "Haritaki", amount: "40 mg" },
      { name: "Amla", amount: "40 mg" },
      { name: "Sanay Patra", amount: "30 mg" },
      { name: "Yavani", amount: "25 mg" },
    ],
  },
  {
    id: "ojasbal-vati",
    code: "OJ-03",
    name: "Ojasbal Vati",
    focus: "Immunity",
    category: "Immunity & Care",
    packSize: "60 Vati",
    price: 29,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.43.01.jpeg",
    imageAlt:
      "Phyto Signature Ojasbal Vati Ayurvedic formulation for daily immunity",
    summary:
      "Strengthens natural defense with Amla, Giloy, Ashwagandha, and Tulsi.",
    dosage: "Take as directed by the Physician.",
    status: "popular",
    statusLabel: "Popular",
    ingredients: [
      { name: "Amla", amount: "200 mg" },
      { name: "Giloy", amount: "100 mg" },
      { name: "Bhringraj", amount: "50 mg" },
      { name: "Tulsi", amount: "50 mg" },
      { name: "Ashwagandha", amount: "40 mg" },
      { name: "Giloy Powder", amount: "40 mg" },
      { name: "Kutki", amount: "20 mg" },
    ],
  },
  {
    id: "prashanti-mannshuk-vati",
    code: "PM-04",
    name: "Prashanti Mannshuk Vati",
    focus: "Anxiety & Calm",
    category: "Detox & Balance",
    packSize: "60 Vati",
    price: 32,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.59 (1).jpeg",
    imageAlt:
      "Phyto Signature Prashanti Mannshuk Vati Ayurvedic formulation for stress and anxiety",
    summary:
      "Blend of 18 time-tested herbs to calm the mind, reduce stress, and support restful sleep.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    status: "new-formula",
    statusLabel: "New",
    ingredients: [
      { name: "Ashwagandha", amount: "250 mg" },
      { name: "Bacopa Monnieri", amount: "150 mg" },
      { name: "Rhodiola Rosea Root", amount: "100 mg" },
      { name: "Convolvulus Pluricaulis", amount: "75 mg" },
      { name: "Panax Ginseng", amount: "75 mg" },
      { name: "Maca Root", amount: "75 mg" },
      { name: "Hemidesmus Indicus", amount: "50 mg" },
      { name: "Passiflora Incarnata", amount: "50 mg" },
      { name: "Chamomile", amount: "50 mg" },
    ],
  },
  {
    id: "amritshuddhi-vati",
    code: "AS-05",
    name: "Amritshuddhi Vati",
    focus: "Detox",
    category: "Detox & Balance",
    packSize: "60 Vati",
    price: 34,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.59.jpeg",
    imageAlt:
      "Phyto Signature Amritshuddhi Vati Ayurvedic formulation for daily detox",
    summary:
      "Daily detox blend with 32 potent ingredients to cleanse, boost digestion, and restore vitality.",
    dosage:
      "Take one Vati twice daily, morning and night after meals with lukewarm water or as directed by the Physician.",
    status: "popular",
    statusLabel: "Popular",
    ingredients: [
      { name: "Mandoor", amount: "195 mg" },
      { name: "Loh Bhasam", amount: "195 mg" },
      { name: "Triphala", amount: "20 mg" },
      { name: "Kalmegh", amount: "20 mg" },
      { name: "Kutki", amount: "20 mg" },
      { name: "Charyata", amount: "20 mg" },
      { name: "Gokhru", amount: "10 mg" },
      { name: "Haritaki", amount: "10 mg" },
      { name: "Amla", amount: "10 mg" },
      { name: "Trikatu", amount: "10 mg" },
      { name: "Giloy", amount: "10 mg" },
    ],
  },
  {
    id: "kasamrit-vati",
    code: "KS-06",
    name: "Kasamrit Vati",
    focus: "Cough & Cold",
    category: "Respiratory",
    packSize: "60 Vati",
    price: 24,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.58 (2).jpeg",
    imageAlt:
      "Phyto Signature Kasamrit Vati Ayurvedic formulation for cough and cold",
    summary:
      "Eleven natural herbs to soothe throat irritation, ease congestion, and support clear breathing.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    ingredients: [
      { name: "Tulsi Ext.", amount: "75 mg" },
      { name: "Sonth (Dry Ginger)", amount: "60 mg" },
      { name: "Marich", amount: "50 mg" },
      { name: "Pippali", amount: "50 mg" },
      { name: "Yashtimadhu", amount: "50 mg" },
      { name: "Vasa", amount: "50 mg" },
      { name: "Kantakari", amount: "40 mg" },
      { name: "Haridra", amount: "40 mg" },
      { name: "Lavang", amount: "25 mg" },
      { name: "Tvak (Dalchini)", amount: "20 mg" },
    ],
  },
  {
    id: "pranabal-vati",
    code: "PB-07",
    name: "Pranabal Vati",
    focus: "Low BP",
    category: "Heart & BP",
    packSize: "60 Vati",
    price: 28,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.58 (1).jpeg",
    imageAlt:
      "Phyto Signature Pranabal Vati Ayurvedic formulation for low blood pressure",
    summary:
      "Ayurvedic care for balanced blood pressure, heart support, stress resilience, and stamina.",
    dosage: "Take as directed by the Physician.",
    ingredients: [
      { name: "Javitri", amount: "50 mg" },
      { name: "Jaiphal", amount: "50 mg" },
      { name: "Laung", amount: "50 mg" },
      { name: "Kakaraa", amount: "50 mg" },
      { name: "Ashwagandha", amount: "50 mg" },
      { name: "Bidari Kand", amount: "50 mg" },
      { name: "Gokhru Phal", amount: "50 mg" },
      { name: "Loh Bhasma", amount: "15 mg" },
      { name: "Jar Paan", amount: "15 mg" },
    ],
  },
  {
    id: "nasarogya-vati",
    code: "NS-08",
    name: "Nasarogya Vati",
    focus: "Sinusitis",
    category: "Respiratory",
    packSize: "60 Vati",
    price: 26,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.43.01 (1).jpeg",
    imageAlt:
      "Phyto Signature Nasarogya Vati Ayurvedic formulation for sinusitis relief",
    summary:
      "Targets sinus congestion, nasal blockage, headache heaviness, and allergic rhinitis.",
    dosage: "Take as directed by the Physician.",
    status: "new-formula",
    statusLabel: "New",
    ingredients: [
      { name: "Nimba", amount: "20 mg" },
      { name: "Tulsi", amount: "20 mg" },
      { name: "Haridra", amount: "20 mg" },
      { name: "Pippali", amount: "20 mg" },
      { name: "Amalaki", amount: "20 mg" },
      { name: "Vasaka", amount: "20 mg" },
      { name: "Yashtimadhu", amount: "20 mg" },
      { name: "Guduchi", amount: "20 mg" },
      { name: "Shunthi", amount: "20 mg" },
      { name: "Mentha", amount: "20 mg" },
    ],
  },
  {
    id: "bawasir-vati",
    code: "BW-09",
    name: "Bawasir Vati",
    focus: "Piles Care",
    category: "Digestion",
    packSize: "60 Vati",
    price: 25,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.56.jpeg",
    imageAlt:
      "Phyto Signature Bawasir Vati Ayurvedic piles care formulation",
    summary:
      "Helps reduce swelling and inflammation while promoting regularity and digestive relief.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    ingredients: [
      { name: "Suran (Suran Kand)", amount: "100 mg" },
      { name: "Nagkesar", amount: "75 mg" },
      { name: "Lodhra", amount: "75 mg" },
      { name: "Haritaki", amount: "75 mg" },
      { name: "Kutaj", amount: "75 mg" },
      { name: "Amla", amount: "50 mg" },
      { name: "Daruhaldi", amount: "50 mg" },
    ],
  },
  {
    id: "amlashanti-vati",
    code: "AM-10",
    name: "Amlashanti Vati",
    focus: "Acidity",
    category: "Digestion",
    packSize: "60 Vati",
    price: 24,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.57 (1).jpeg",
    imageAlt:
      "Phyto Signature Amlashanti Vati Ayurvedic formulation for acidity",
    summary:
      "Time-tested herbs that soothe acidity, calm heartburn, and restore digestive comfort.",
    dosage: "Take as directed by the Physician.",
    ingredients: [
      { name: "Namak", amount: "80 mg" },
      { name: "Zeera", amount: "50 mg" },
      { name: "Podina", amount: "40 mg" },
      { name: "Kali Mirch", amount: "40 mg" },
      { name: "Kachur", amount: "30 mg" },
      { name: "Sonth", amount: "30 mg" },
      { name: "Ajwain", amount: "30 mg" },
      { name: "Amchura", amount: "30 mg" },
      { name: "Shankh Bhasam", amount: "30 mg" },
      { name: "Ilachi", amount: "30 mg" },
      { name: "Arq Mool", amount: "30 mg" },
      { name: "Peet Kapardika Bhasam", amount: "30 mg" },
    ],
  },
  {
    id: "jwarashanti-vati",
    code: "JW-11",
    name: "Jwarashanti Vati",
    focus: "Fever",
    category: "Immunity & Care",
    packSize: "60 Vati",
    price: 26,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.56 (1).jpeg",
    imageAlt:
      "Phyto Signature Jwarashanti Vati Ayurvedic formulation for fever relief",
    summary:
      "Helps reduce fever, ease headache and body ache, and support immunity during recovery.",
    dosage: "Take as directed by the Physician.",
    ingredients: [
      { name: "Giloy (Guduchi)", amount: "75 mg" },
      { name: "Tulsi", amount: "50 mg" },
      { name: "Sudarshan", amount: "50 mg" },
      { name: "Neem", amount: "50 mg" },
      { name: "Kiratatika (Kalmegh)", amount: "50 mg" },
      { name: "Musta (Nagar Motha)", amount: "50 mg" },
      { name: "Yashtimadhu", amount: "40 mg" },
      { name: "Sunthi (Sonth)", amount: "35 mg" },
      { name: "Pippali", amount: "25 mg" },
      { name: "Marich (Kali Mirch)", amount: "25 mg" },
    ],
  },
  {
    id: "cystara-vati",
    code: "CY-12",
    name: "Cystara Vati",
    focus: "Hormonal Balance",
    category: "Women's Health",
    packSize: "60 Vati",
    price: 30,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.43.00.jpeg",
    imageAlt:
      "Phyto Signature Cystara Vati Ayurvedic ovarian wellness and hormonal balance formula",
    summary:
      "Ovarian wellness and hormonal balance formula supporting regular cycles.",
    dosage: "Take as directed by the Physician.",
    status: "new-formula",
    statusLabel: "New",
    ingredients: [
      { name: "Kikkar Chhal", amount: "60 mg" },
      { name: "Mussabar", amount: "55 mg" },
      { name: "Sohaga Lattu", amount: "50 mg" },
      { name: "Sonth", amount: "50 mg" },
      { name: "Heera Kasis", amount: "45 mg" },
      { name: "Kalonji", amount: "30 mg" },
      { name: "Gajar Beej", amount: "30 mg" },
      { name: "Mooli", amount: "30 mg" },
      { name: "Nag Bala", amount: "30 mg" },
    ],
  },
  {
    id: "swet-padar-rodhak-vati",
    code: "SW-13",
    name: "Swet Padar Rodhak Vati",
    focus: "Women's Wellness",
    category: "Women's Health",
    packSize: "60 Vati",
    price: 29,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.42.57.jpeg",
    imageAlt:
      "Phyto Signature Swet Padar Rodhak Vati Ayurvedic formula for women's wellness",
    summary:
      "Traditional blend to purify, balance hormones, and support women's reproductive wellness.",
    dosage: "Take as directed by the Physician.",
    ingredients: [
      { name: "Dhanyak Powder", amount: "100 mg" },
      { name: "Ashoka Ext.", amount: "100 mg" },
      { name: "Rishya gandha Powder", amount: "80 mg" },
      { name: "Satavari Ext.", amount: "50 mg" },
      { name: "Musta Ext.", amount: "40 mg" },
      { name: "Amla Ext.", amount: "25 mg" },
      { name: "Neem Ext.", amount: "22 mg" },
    ],
  },
  {
    id: "kayasantulan-vati",
    code: "KY-14",
    name: "Kayasantulan Vati",
    focus: "Weight Balance",
    category: "Detox & Balance",
    packSize: "60 Vati",
    price: 27,
    image: "/assets/WhatsApp Image 2026-12-18 at 14.43.00 (1).jpeg",
    imageAlt:
      "Phyto Signature Kayasantulan Vati Ayurvedic weight balance formula",
    summary:
      "Supports healthy weight management, boosts metabolism, and promotes digestive harmony.",
    dosage:
      "Take one Vati twice daily, once in the morning and once at night, preferably after meals with lukewarm water or as directed by the Physician.",
    ingredients: [
      { name: "Garcinia (Kokum)", amount: "75 mg" },
      { name: "Triphala", amount: "70 mg" },
      { name: "Guggul", amount: "65 mg" },
      { name: "Jeera", amount: "50 mg" },
      { name: "Methi", amount: "50 mg" },
      { name: "Green Tea Ext.", amount: "50 mg" },
      { name: "Marich", amount: "40 mg" },
      { name: "Sonth (Dry Ginger)", amount: "35 mg" },
      { name: "Pippali", amount: "25 mg" },
      { name: "Tvak (Dalchini)", amount: "20 mg" },
    ],
  },
];
