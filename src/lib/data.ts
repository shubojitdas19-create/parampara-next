export type Department = "sarees" | "readymade" | "winter" | "home";

export type Occasion = "bridal" | "festive" | "daily" | "winter" | "home";

export interface Product {
  id: string;
  slug: string;
  title: string;
  titleBn: string;
  department: Department;
  category: string;
  categoryBn: string;
  fabric: string;
  occasion: Occasion;
  price: number;
  originalPrice?: number;
  image: string;
  gallery?: string[];
  badge?: "Silk Mark" | "Woolmark" | "Bandhan Signature" | "Chaitra Special" | "New Arrival";
  colors?: string[];
  sizes?: string[];
  blousePiece?: string;
  dimensions?: string;
  care?: string;
  description: string;
  descriptionBn: string;
  featured?: boolean;
  bestseller?: boolean;
}

export interface CollectionItem {
  slug: string;
  title: string;
  titleBn: string;
  subtitle: string;
  image: string;
  href: string;
  tag: string;
}

export const STORE_INFO = {
  name: "Parampara",
  nameBn: "পরম্পরা",
  parentEntity: "Variety Textile Agency",
  taglineBn: "সাজ ও সজ্জার ঐতিহ্যে গড়া",
  taglineEn: "Clothing with the Tradition",
  legacyYears: 30,
  address: "64/1A, Feeder Road, Belghoria, Kolkata – 700056",
  addressBn: "৬৪/১এ, ফিডার রোড, বেলঘরিয়া (হেড পোস্ট অফিসের পাশে), কলকাতা – ৭০০০৫৬",
  landmark: "Beside Belghoria Head Post Office",
  phone: "033 2544 0942",
  phoneHref: "tel:+913325440942",
  whatsappHref: "https://wa.me/913325440942",
  emails: ["parampara64vta@yahoo.in", "parampara.bel@gmail.com"],
  hours: "Daily: 10:30 AM – 9:00 PM (Open all 7 days during Puja & Chaitra)",
  facebookUrl: "https://www.facebook.com/share/v/1C4kxQTfVg/",
};

export const WEAVES_LIST = [
  { name: "Bandhan Benarasi", bn: "বন্ধন বেনারসি" },
  { name: "Kanchipuram Silk", bn: "কাঞ্চিপুরম সিল্ক" },
  { name: "Dhakai Jamdani", bn: "ঢাকাই জামদানি" },
  { name: "Korial Jamdani", bn: "কোরিয়াল জামদানি" },
  { name: "Soft Dhakai", bn: "সফট ঢাকাই" },
  { name: "Matka Silk", bn: "মটকা সিল্ক" },
  { name: "Tussar Silk", bn: "তসর সিল্ক" },
  { name: "Bhagalpuri Silk", bn: "ভাগলপুরী সিল্ক" },
  { name: "Garad Silk", bn: "গরদ সিল্ক" },
  { name: "Assam Silk", bn: "আসাম সিল্ক" },
  { name: "Pashmina Silk", bn: "পশমিনা সিল্ক" },
  { name: "Chanderi", bn: "চান্দেরি" },
  { name: "Maheshwari", bn: "মাহেশ্বরী" },
  { name: "Kathiawari", bn: "কাথিয়াওয়াড়ি" },
  { name: "Bombay Cotton", bn: "বম্বে কটন" },
  { name: "Special Handloom", bn: "স্পেশাল হ্যান্ডলুম" },
  { name: "Branded Readymade", bn: "ব্র্যান্ডেড রেডিমেড" },
  { name: "Woolmark Winterwear", bn: "উলমার্ক শীতপোশাক" },
];

export const QUICK_CATEGORIES = [
  { label: "Bandhan Benarasi", labelBn: "বন্ধন বেনারসি", href: "/bandhan-benarasi", icon: "sparkles" },
  { label: "Jamdani", labelBn: "জামদানি", href: "/shop?department=sarees&category=Jamdani", icon: "feather" },
  { label: "Kanchipuram", labelBn: "কাঞ্চিপুরম", href: "/shop?department=sarees&category=Kanchipuram", icon: "crown" },
  { label: "Tussar & Matka", labelBn: "তসর ও মটকা", href: "/shop?department=sarees&category=Matka+%26+Tussar", icon: "sun" },
  { label: "Cotton & Tant", labelBn: "তাঁত ও সুতি", href: "/shop?department=sarees&category=Cotton+%26+Tant", icon: "leaf" },
  { label: "Kurtis & Lehenga", labelBn: "কুর্তি ও লেহেঙ্গা", href: "/shop?department=readymade", icon: "shirt" },
  { label: "Menswear", labelBn: "পুরুষদের পোশাক", href: "/shop?department=readymade&category=Menswear", icon: "tag" },
  { label: "Winter Wear", labelBn: "শীত পোশাক", href: "/shop?department=winter", icon: "snowflake" },
  { label: "Home & Bedding", labelBn: "ঘর ও বেডিং", href: "/shop?department=home", icon: "home" },
];

export const PRODUCTS: Product[] = [
  // --- SAREES: BANDHAN BENARASI ---
  {
    id: "bb-01",
    slug: "bandhan-sindoor-katan-benarasi",
    title: "Bandhan Sindoor Red Katan Benarasi",
    titleBn: "বন্ধন সিঁদুর-লাল কাতান বেনারসি",
    department: "sarees",
    category: "Bandhan Benarasi",
    categoryBn: "বন্ধন বেনারসি",
    fabric: "Pure Katan Silk with Handwoven Zari",
    occasion: "bridal",
    price: 16500,
    originalPrice: 18500,
    image: "/images/stitch/bandhan-sindoor-katan.png",
    gallery: [
      "/images/stitch/bandhan-sindoor-katan.png",
      "/images/stitch/bandhan-bridal-hero.png",
      "/images/campaign-bandhan-bridal.jpg",
    ],
    badge: "Bandhan Signature",
    colors: ["Sindoor Red", "Crimson Gold", "Rani Maroon"],
    blousePiece: "Included (0.9m unstitched brocade silk)",
    dimensions: "5.5m Saree + 0.9m Blouse Piece",
    care: "Dry clean only. Store wrapped in mulmul cloth.",
    description:
      "Handwoven exclusively under Parampara's signature Bandhan Benarasi house label. Intricate kadwa floral jaal and temple zari border crafted for Bengali weddings.",
    descriptionBn:
      "পরম্পরার নিজস্ব ডিজাইনে হাতে বোনা বন্ধন বেনারসি — বিয়ের আসরে চিরন্তন আভিজাত্য।",
    featured: true,
    bestseller: true,
  },
  {
    id: "bb-02",
    slug: "bandhan-crimson-zari-bridal",
    title: "Bandhan Crimson Kadwa Zari Benarasi",
    titleBn: "বন্ধন রয়্যাল ক্রিমসন জরি বেনারসি",
    department: "sarees",
    category: "Bandhan Benarasi",
    categoryBn: "বন্ধন বেনারসি",
    fabric: "Pure Mulberry Katan Silk",
    occasion: "bridal",
    price: 21800,
    image: "/images/stitch/bandhan-crimson-zari.png",
    gallery: [
      "/images/stitch/bandhan-crimson-zari.png",
      "/images/stitch/hero-benarasi-editorial.png",
    ],
    badge: "Silk Mark",
    colors: ["Deep Crimson", "Antique Gold"],
    blousePiece: "Included (0.9m zari border silk)",
    dimensions: "5.5m Saree + 0.9m Blouse Piece",
    care: "Dry clean only. Refold periodically along opposite creases.",
    description:
      "A flagship bridal heirloom featuring dense antique gold motifs across the pallu and pleats, certified 100% pure silk.",
    descriptionBn:
      "বিয়েতে না বৌভাতে? বন্ধন বেনারসির সূক্ষ্ম জরির কাজ আপনার সাজকে করে তুলবে অনন্যা।",
    featured: true,
  },
  {
    id: "bb-03",
    slug: "bandhan-boubhat-rose-tissue",
    title: "Bandhan Boubhat Rose Gold Benarasi",
    titleBn: "বন্ধন বৌভাত রোজ-গোল্ড বেনারসি",
    department: "sarees",
    category: "Bandhan Benarasi",
    categoryBn: "বন্ধন বেনারসি",
    fabric: "Katan Organza & Zari Tissue Blend",
    occasion: "bridal",
    price: 14900,
    image: "/images/stitch/bandhan-boubhat-rose.png",
    gallery: ["/images/stitch/bandhan-boubhat-rose.png"],
    badge: "Bandhan Signature",
    colors: ["Dusty Rose", "Champagne Gold"],
    blousePiece: "Included (0.9m matching silk)",
    dimensions: "5.5m Saree + 0.9m Blouse Piece",
    care: "Dry clean only.",
    description:
      "Designed specifically for বৌভাত (Boubhat) receptions—soft pastel rose woven with luminous gold butis for effortless evening grace.",
    descriptionBn:
      "বৌভাতের সন্ধ্যার জন্য বিশেষভাবে বোনা হালকা গোলাপি ও সোনালি জরির বেনারসি।",
    featured: true,
  },

  // --- SAREES: SILK, KANCHI, MATKA, JAMDANI, COTTON (Combining Real Shoot Photos + Editorial) ---
  {
    id: "sr-01",
    slug: "wine-maroon-kanchipuram-silk",
    title: "Barsha Wine-Maroon Kanchipuram Silk",
    titleBn: "বর্ষা ওয়াইন-মেরুন কাঞ্চিপুরম সিল্ক",
    department: "sarees",
    category: "Kanchipuram",
    categoryBn: "কাঞ্চিপুরম",
    fabric: "Pure Mulberry Kanchipuram Silk",
    occasion: "festive",
    price: 13400,
    originalPrice: 14900,
    image: "/images/saree-kanchipuram-wine.jpg",
    gallery: [
      "/images/saree-kanchipuram-wine.jpg",
      "/images/stitch/hero-kanchipuram-editorial.png",
    ],
    badge: "Silk Mark",
    colors: ["Wine Maroon", "Temple Gold"],
    blousePiece: "Included (Contrast antique gold)",
    dimensions: "5.5m Saree + 0.85m Blouse Piece",
    care: "Dry clean only.",
    description:
      "Rich wine-maroon Kanchipuram weave from our signature photoshoot collection, finished with a wide korvai gold zari border.",
    descriptionBn:
      "১০০ ভাগ খাঁটি সিল্ক মার্ক যুক্ত কাঞ্চিপুরম — পুজো ও যেকোনো শুভ অনুষ্ঠানের সেরা পছন্দ।",
    featured: true,
    bestseller: true,
  },
  {
    id: "sr-02",
    slug: "olive-maroon-matka-tussar-silk",
    title: "Olive & Maroon Handloom Matka Silk",
    titleBn: "জলপাই-মেরুন হ্যান্ডলুম মটকা সিল্ক",
    department: "sarees",
    category: "Matka & Tussar",
    categoryBn: "মটকা ও তসর",
    fabric: "Handspun Matka Tussar Silk",
    occasion: "festive",
    price: 7850,
    image: "/images/saree-olive-matka-silk.jpg",
    gallery: [
      "/images/saree-olive-matka-silk.jpg",
      "/images/stitch/hero-tussar-editorial.png",
    ],
    badge: "Silk Mark",
    colors: ["Olive Green", "Tussar Beige & Maroon"],
    blousePiece: "Included (0.85m olive matka)",
    dimensions: "5.5m Saree + 0.85m Blouse Piece",
    care: "Dry clean recommended.",
    description:
      "Earthy Bengal handloom Matka silk featuring temple-inspired woven borders in maroon and natural kora tussar tones.",
    descriptionBn:
      "বাংলার নিজস্ব হাতে বোনা মটকা তসর — নরম টেক্সচার ও আভিজাত্যের মেলবন্ধন।",
    featured: true,
    bestseller: true,
  },
  {
    id: "sr-03",
    slug: "amber-black-heritage-silk",
    title: "Amber & Charcoal Heritage Silk Saree",
    titleBn: "কমলা-কালো ঐতিহ্যবাহী সিল্ক শাড়ি",
    department: "sarees",
    category: "Assam & Regional Silk",
    categoryBn: "আঞ্চলিক সিল্ক",
    fabric: "Pure Mulberry & Zari Border Silk",
    occasion: "festive",
    price: 9600,
    image: "/images/saree-orange-black-silk.jpg",
    gallery: ["/images/saree-orange-black-silk.jpg"],
    badge: "Silk Mark",
    colors: ["Tangerine Amber", "Charcoal Black"],
    blousePiece: "Included (Charcoal black with gold border)",
    dimensions: "5.5m Saree + 0.85m Blouse Piece",
    care: "Dry clean only.",
    description:
      "Striking burnt-orange body contrasted by a deep charcoal pallu richly patterned with classical temple and peacock motifs.",
    descriptionBn:
      "সিল্ক মার্ক অনুমোদিত খাঁটি সিল্ক — উৎসবের দিনে নজরকাড়া রঙের বৈচিত্র্য।",
    bestseller: true,
  },
  {
    id: "sr-04",
    slug: "tribal-batik-matka-saree",
    title: "Artisan Tribal Batik Matka Saree",
    titleBn: "হ্যান্ড-বাটিক ট্রাইবাল মটকা শাড়ি",
    department: "sarees",
    category: "Matka & Tussar",
    categoryBn: "মটকা ও তসর",
    fabric: "Handloom Matka Cotton-Silk",
    occasion: "daily",
    price: 5400,
    image: "/images/saree-matka-tribal.jpg",
    gallery: ["/images/saree-matka-tribal.jpg", "/images/stitch/bestseller-tussar-kantha.png"],
    badge: "New Arrival",
    colors: ["Terracotta & Black", "Natural Peach"],
    blousePiece: "Included",
    dimensions: "5.5m Saree + 0.85m Blouse Piece",
    care: "Gentle cold hand wash or dry clean.",
    description:
      "Handcrafted wax-resist batik artistry inspired by Santiniketan folk motifs on breathable Bengal matka.",
    descriptionBn:
      "শান্তিনিকেতনী বাটিকের ছোঁয়ায় আধুনিক ও আরামদায়ক মটকা শাড়ি।",
  },
  {
    id: "sr-05",
    slug: "korial-dhakai-jamdani-ivory",
    title: "Korial Dhakai Jamdani — Ivory & Alta",
    titleBn: "কোরিয়াল ঢাকাই জামদানি (আইভরি ও আলতা)",
    department: "sarees",
    category: "Jamdani",
    categoryBn: "জামদানি",
    fabric: "100-Count Handloom Cotton Muslin",
    occasion: "festive",
    price: 6800,
    image: "/images/stitch/bestseller-jamdani-ivory.png",
    gallery: [
      "/images/stitch/bestseller-jamdani-ivory.png",
      "/images/stitch/hero-jamdani-editorial.png",
      "/images/saree-bridal-jamdani-duo.jpg",
    ],
    badge: "Silk Mark",
    colors: ["Kora Ivory & Alta Red", "Olive & Gold"],
    blousePiece: "No separate blouse (traditional handloom)",
    dimensions: "5.5m Handwoven Saree",
    care: "Dry clean or gentle starch wash.",
    description:
      "Feather-light hand-loomed Dhakai Jamdani with traditional geometric panna-hajar motifs and crisp alta-red selvedge.",
    descriptionBn:
      "বাঙালির চিরন্তন অহংকার — হাতে বোনা হালকা ও আরামদায়ক কোরিয়াল ঢাকাই জামদানি।",
    featured: true,
    bestseller: true,
  },
  {
    id: "sr-06",
    slug: "sharadiya-garad-puja-silk",
    title: "Sharadiya Pure Garad Puja Silk",
    titleBn: "শারদীয়া খাঁটি গরদ সিল্ক",
    department: "sarees",
    category: "Garad & Puja Silk",
    categoryBn: "গরদ সিল্ক",
    fabric: "Pure Murshidabad Garad Silk",
    occasion: "festive",
    price: 8900,
    image: "/images/stitch/bestseller-garad-puja.png",
    gallery: ["/images/stitch/bestseller-garad-puja.png"],
    badge: "Silk Mark",
    colors: ["Kora White & Sindoor Red"],
    blousePiece: "Included (0.85m)",
    dimensions: "5.5m Saree + 0.85m Blouse Piece",
    care: "Dry clean only.",
    description:
      "Sacred Ashtami & Dashami classic—unbleached Murshidabad mulberry silk paired with an auspicious alta-red border.",
    descriptionBn:
      "অষ্টমী ও দশমীর পুজোর সাজের অপরিহার্য ঐতিহ্য — মুর্শিদাবাদের খাঁটি গরদ।",
    bestseller: true,
  },
  {
    id: "sr-07",
    slug: "bengal-tant-cotton-chaitra",
    title: "Fulia Handloom Tant Cotton Saree",
    titleBn: "ফুলিয়া হ্যান্ডলুম তাঁতের সুতির শাড়ি",
    department: "sarees",
    category: "Cotton & Tant",
    categoryBn: "তাঁত ও সুতি",
    fabric: "Pure Bengal Handloom Cotton",
    occasion: "daily",
    price: 1650,
    originalPrice: 1950,
    image: "/images/stitch/bestseller-tant-cotton.png",
    gallery: ["/images/stitch/bestseller-tant-cotton.png", "/images/campaign-chaitra-cotton.jpg"],
    badge: "Chaitra Special",
    colors: ["Crimson & White", "Mustard & Indigo"],
    blousePiece: "Traditional 5.5m without blouse",
    dimensions: "5.5m Handloom Cotton",
    care: "Gentle hand wash in cold water.",
    description:
      "Crisp, breathable everyday Bengal tant saree—our Chaitra & summer bestseller loved across Belghoria households.",
    descriptionBn:
      "নামমাত্র দামে সুতির শাড়ি নানা নামের — প্রতিদিনের আরামের জন্য ফুলিয়ার তাঁত।",
    bestseller: true,
  },
  {
    id: "sr-08",
    slug: "blush-pink-embroidered-net",
    title: "Blush Pink Zardozi & Sequin Net Saree",
    titleBn: "গোলাপি এমব্রয়ডারি নেট পার্টি শাড়ি",
    department: "sarees",
    category: "Party & Net",
    categoryBn: "পার্টি ও নেট",
    fabric: "Soft French Net with Resham & Sequin",
    occasion: "festive",
    price: 6200,
    image: "/images/saree-pink-net.jpg",
    gallery: ["/images/saree-pink-net.jpg"],
    badge: "New Arrival",
    colors: ["Blush Pink", "Silver Rose"],
    blousePiece: "Included (Embroidered raw silk)",
    dimensions: "5.5m Saree + 0.9m Blouse Piece",
    care: "Dry clean only.",
    description:
      "Contemporary party-wear net saree featuring delicate floral resham embroidery and scalloped sequin borders.",
    descriptionBn:
      "রিসেপশন ও পার্টির জন্য আধুনিক গোলাপি নেট ও সূক্ষ্ম জরির কাজের শাড়ি।",
  },

  // --- DEPARTMENT 2: READYMADE GARMENTS ---
  {
    id: "rm-01",
    slug: "festive-handblock-kurti-set",
    title: "Chanderi Silk-Blend Festive Kurti Set",
    titleBn: "উৎসবের চান্দেরি কুর্তি সেট",
    department: "readymade",
    category: "Kurtis",
    categoryBn: "কুর্তি",
    fabric: "Chanderi Cotton-Silk with Muslin Lining",
    occasion: "festive",
    price: 2450,
    originalPrice: 2800,
    image: "/images/stitch/dept-kurti-festive.png",
    badge: "New Arrival",
    colors: ["Maroon Gold", "Mustard Ivory"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    care: "Gentle wash or dry clean.",
    description:
      "Tailored straight-cut festive kurti paired with woven pallazo and organza dupatta—ready to wear from Parampara's ladies garment floor.",
    descriptionBn:
      "আধুনিক ও ঐতিহ্যবাহী ডিজাইনের ব্র্যান্ডেড কুর্তি কালেকশন।",
    bestseller: true,
  },
  {
    id: "rm-02",
    slug: "bridal-embroidered-lehenga-set",
    title: "Zari Embroidered Bridal & Sangeet Lehenga",
    titleBn: "ডিজাইনার জরি এমব্রয়ডারি লেহেঙ্গা",
    department: "readymade",
    category: "Lehengas",
    categoryBn: "লেহেঙ্গা",
    fabric: "Raw Silk & Net Dupatta",
    occasion: "bridal",
    price: 12900,
    image: "/images/stitch/dept-lehenga-bridal.png",
    badge: "Bandhan Signature",
    colors: ["Deep Alta Maroon", "Emerald Wine"],
    sizes: ["Semi-Stitched (Free Size)", "M", "L"],
    care: "Dry clean only.",
    description:
      "Intricate gota-patti and zari motif lehenga set curated for sangeet, engagement, and festive celebrations.",
    descriptionBn:
      "বিয়ে ও অনুষ্ঠানের জন্য আধুনিক ডিজাইনার লেহেঙ্গা।",
  },
  {
    id: "rm-03",
    slug: "branded-linen-cotton-mens-shirt",
    title: "Branded Pure Linen-Cotton Formal Shirt",
    titleBn: "ব্র্যান্ডেড লিনেন-কটন শার্ট",
    department: "readymade",
    category: "Menswear",
    categoryBn: "পুরুষদের পোশাক",
    fabric: "100% Giza Cotton-Linen",
    occasion: "daily",
    price: 1590,
    image: "/images/stitch/dept-mens-shirt.png",
    colors: ["Ivory Cream", "Navy", "Olive"],
    sizes: ["38 (M)", "40 (L)", "42 (XL)", "44 (XXL)"],
    care: "Machine wash cold.",
    description:
      "Crisp, breathable branded menswear shirt for office, Puja pandal-hopping, and family gatherings.",
    descriptionBn:
      "বড়দের হরেক পোশাক — সবই ব্র্যান্ডেড শার্ট ও টি-শার্ট।",
  },
  {
    id: "rm-04",
    slug: "branded-stretch-denim-jeans",
    title: "Branded Comfort-Stretch Denim Jeans",
    titleBn: "ব্র্যান্ডেড কমফোর্ট স্ট্রেচ জিন্স",
    department: "readymade",
    category: "Menswear",
    categoryBn: "পুরুষদের পোশাক",
    fabric: "98% Cotton, 2% Elastane Denim",
    occasion: "daily",
    price: 1890,
    image: "/images/stitch/dept-mens-denim.png",
    colors: ["Classic Indigo", "Charcoal Wash"],
    sizes: ["30", "32", "34", "36", "38"],
    care: "Wash inside out in cold water.",
    description:
      "Authentic branded denim with tailored tapered fit—part of Parampara's complete family readymade department.",
    descriptionBn:
      "প্রতিদিনের ব্যবহারের জন্য ব্র্যান্ডেড জিন্স ও ক্যাজুয়াল পোশাক।",
  },

  // --- DEPARTMENT 3: WINTER COLLECTION (WOOLMARK) ---
  {
    id: "wn-01",
    slug: "kashmiri-jamawar-woolmark-shawl",
    title: "Woolmark Kashmiri Jamawar Woven Shawl",
    titleBn: "উলমার্ক কাশ্মীরি জামাওয়ার শাল",
    department: "winter",
    category: "Shawls & Stoles",
    categoryBn: "শাল ও স্টোল",
    fabric: "100% Pure Merino Wool",
    occasion: "winter",
    price: 4250,
    originalPrice: 4800,
    image: "/images/stitch/dept-winter-shawl.png",
    gallery: ["/images/stitch/dept-winter-shawl.png", "/images/campaign-winter-warmth.jpg"],
    badge: "Woolmark",
    colors: ["Crimson Gold", "Ivory Paisley"],
    dimensions: "100cm x 200cm",
    care: "Dry clean only.",
    description:
      "Certified pure wool Jamawar shawl offering lightweight warmth and timeless paisley elegance for Kolkata winters.",
    descriptionBn:
      "শীত মানে চাই উষ্ণতা — উলমার্ক অনুমোদিত খাঁটি পশম ও জামাওয়ার শাল।",
    bestseller: true,
  },
  {
    id: "wn-02",
    slug: "heritage-knit-cardigan-sweater",
    title: "Heritage Cable-Knit Wool Cardigan",
    titleBn: "উলেন কেবল-নিট কার্ডিগান ও সোয়েটার",
    department: "winter",
    category: "Sweaters & Cardigans",
    categoryBn: "সোয়েটার ও কার্ডিগান",
    fabric: "Pure Wool & Cashmere Blend",
    occasion: "winter",
    price: 2690,
    image: "/images/stitch/dept-winter-sweater.png",
    gallery: ["/images/stitch/dept-winter-sweater.png", "/images/campaign-winter-cardigan.jpg"],
    badge: "Woolmark",
    colors: ["Berry Maroon", "Oatmeal", "Mustard"],
    sizes: ["M", "L", "XL", "XXL"],
    care: "Hand wash cold with wool detergent.",
    description:
      "Cozy winter cardigan crafted for warmth without bulk. Explore sweaters, jackets, woolen kurtis, and blankets in store.",
    descriptionBn:
      "শাল, সোয়েটার, কার্ডিগান, জ্যাকেট ও উলেন কুর্তির সম্পূর্ণ শীতকালীন সম্ভার।",
  },

  // --- DEPARTMENT 4: HOME FURNISHING & BEDDING ---
  {
    id: "hm-01",
    slug: "kantha-cotton-king-bedsheet-set",
    title: "Handloom Cotton King Bedsheet & Pillow Set",
    titleBn: "হ্যান্ডলুম কটন কিং বেডশিট সেট",
    department: "home",
    category: "Bedding",
    categoryBn: "বেডিং ও শয্যাদ্রব্য",
    fabric: "300TC Combed Bengal Cotton",
    occasion: "home",
    price: 2150,
    image: "/images/stitch/dept-home-bedding.png",
    badge: "New Arrival",
    colors: ["Ivory & Indigo Block", "Warm Terracotta"],
    dimensions: "108 x 108 inches + 2 Pillow Covers",
    care: "Machine wash gentle.",
    description:
      "Breathable, skin-friendly cotton bedding inspired by traditional Bengal block prints—turning every bedroom into a calm sanctuary.",
    descriptionBn:
      "ছবির মত ঘরকে সাজান মনের মতন করে — নরম সুতির বেডশিট ও পিলো কভার।",
    bestseller: true,
  },
  {
    id: "hm-02",
    slug: "jacquard-silk-blend-window-curtains",
    title: "Zari-Weave Jacquard Curtain Pair (7 ft)",
    titleBn: "জ্যাকার্ড উইভ পর্দা ও ফার্নিশিং (৭ ফুট)",
    department: "home",
    category: "Furnishing",
    categoryBn: "হোম ফার্নিশিং",
    fabric: "Heavy Jacquard Cotton-Silk Blend",
    occasion: "home",
    price: 2890,
    image: "/images/stitch/dept-home-curtains.png",
    colors: ["Antique Gold & Maroon", "Beige Damask"],
    dimensions: "Set of 2 Panels (4ft x 7ft each)",
    care: "Gentle wash or dry clean.",
    description:
      "Richly textured jacquard door and window curtains with matching cushion cover options from Parampara's home furnishing floor.",
    descriptionBn:
      "ঘর সাজাবার আধুনিক পর্দা, কুশন কভার ও সম্পূর্ণ হোম ফার্নিশিং কালেকশন।",
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "bandhan-bridal",
    title: "Bandhan বিয়ে (Biye) & বৌভাত (Boubhat)",
    titleBn: "বন্ধন বিবাহ ও বৌভাত সম্ভার",
    subtitle: "Own-design handwoven Katan & Zari Benarasis crafted for the auspicious pheras.",
    image: "/images/stitch/lookbook-bridal.png",
    href: "/bandhan-benarasi",
    tag: "Signature House Brand",
  },
  {
    slug: "sharadiya-puja",
    title: "Sharadiya Durga Puja Edit",
    titleBn: "শারদীয়া পুজো কালেকশন",
    subtitle: "Murshidabad Garad, Korial Jamdani, and festive Kanchipuram silks for Ashtami to Dashami.",
    image: "/images/stitch/lookbook-puja.png",
    href: "/shop?department=sarees&occasion=festive",
    tag: "Sera Bangali",
  },
  {
    slug: "chaitra-sale",
    title: "Chaitra Sale Cotton & Tant",
    titleBn: "চৈত্র সেল — তাঁত ও সুতি",
    subtitle: "Belghoria's beloved seasonal edit: crisp Fulia Tant, Bombay Cotton & daily handlooms.",
    image: "/images/stitch/lookbook-chaitra.png",
    href: "/shop?department=sarees&occasion=daily",
    tag: "5%–50% Seasonal Value",
  },
  {
    slug: "winter-woolmark",
    title: "Winter Woolmark Warmth",
    titleBn: "শীতের উষ্ণতা — উলমার্ক",
    subtitle: "Pure merino Jamawar shawls, cable-knit cardigans, woolen kurtis, and blankets.",
    image: "/images/stitch/lookbook-winter.png",
    href: "/shop?department=winter",
    tag: "Woolmark Certified",
  },
  {
    slug: "ghorer-saaj",
    title: "Ghorer Saaj — Home & Bedding",
    titleBn: "ঘর সাজাবার সামগ্রী ও বেডিং",
    subtitle: "300TC block-printed bedsheets, jacquard curtains, and cushion accents.",
    image: "/images/stitch/lookbook-home.png",
    href: "/shop?department=home",
    tag: "Home Department",
  },
  {
    slug: "family-readymade",
    title: "Family Readymade Studio",
    titleBn: "বড়দের হরেক ব্র্যান্ডেড পোশাক",
    subtitle: "Festive kurtis, bridal lehengas, branded menswear shirts, and comfort-stretch denim.",
    image: "/images/stitch/lookbook-daily.png",
    href: "/shop?department=readymade",
    tag: "Readymade Floor",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
