# PARAMPARA (পরম্পরা) — Frontend Design & Architecture Blueprint

> **Purpose:** This document is the single source of truth for designing and building the **Parampara (পরম্পরা)** web storefront using **Vercel v0** (Next.js App Router + Tailwind CSS v4 + shadcn/ui + Framer Motion / CSS motion).
> **Scope:** **Strictly Frontend Only.** No backend, no database, no auth server. Use rich, realistic client-side mock data (`src/lib/data.ts`), React Context for Cart/Wishlist state, and local/static assets.
> **Creative Direction:** You have creative liberty on micro-interactions, layout refinements, and motion choreography—**as long as** every decision honors the **Handcrafted Bangaliana Heritage** and **Departmental Store** breadth defined below.

---

## 1. Brand Truth & Store Identity

* **Brand Name:** **Parampara** | **পরম্পরা™**
* **Parent Entity:** Variety Textile Agency
* **Tagline (Bengali):** *"সাজ ও সজ্জার ঐতিহ্যে গড়া"*
* **Tagline (English):** *"Clothing with the Tradition"*
* **Legacy:** **30 Years** of continuous trust, craftsmanship, and community service (*"তিরিশ বছরের অভিজ্ঞতায় সমৃদ্ধ এক সুখকর পরিষেবা"*).
* **Philosophy:** *"আমাদের মূল কারিগর আমাদের ক্রেতাবন্ধুরা"* — Our customers are our true artisans. Blending timeless Indian & Bengali textile heritage with modern, everyday elegance.
* **Flagship Showroom:** 64/1A, Feeder Road, Belghoria, Kolkata – 700056 *(Beside Belghoria Head Post Office)*
* **Contact:** `033 2544 0942` | `parampara64vta@yahoo.in` | `parampara.bel@gmail.com`
* **Certifications:**
  * **Silk Mark** (*"১০০ ভাগ খাঁটি"* — 100% Pure Silk)
  * **Woolmark** (Authentic Winter Wear)
* **Signature House Brand:** **বন্ধন বেনারসি (Bandhan Benarasi)** — Own-design, handwoven designer bridal Benarasi (*"নিজস্ব ডিজাইনে তৈরী হাতে বোনা ডিজাইনার বেনারসি"*). Bridal motto: *"বিয়েতে না বৌভাতে? একথার মানে এই, বন্ধন ছাড়া কোনও বেনারসি কেনা নেই"*.

---

## 2. Business Architecture: Saree-First Departmental Store

Parampara is **not** a single-product boutique; it is a **trusted Bengali family departmental store** where **Sarees are the heart**, surrounded by complete lifestyle departments:

| Department | Bengali Title | Key Categories & Items |
| :--- | :--- | :--- |
| **1. Sarees (Primary Flagship)** | শাড়ির ভুবন | **Bandhan Benarasi** (Bridal/Boubhat), Kanchipuram, Dhakai Jamdani, Soft Dhakai, Korial Jamdani, Matka, Tussar, Bhagalpuri Silk, Garad, Assam Silk, Pashmina Silk, Chanderi, Maheshwari, Kathiawari, Bombay Cotton, Tant / Cotton Sarees, Pink Net & Party Sarees, Synthetic. |
| **2. Readymade Garments** | বড়দের হরেক পোশাক (সবই ব্র্যান্ডেড) | **Women:** Kurti, Lehenga. **Men & Casual:** Branded Shirts, T-Shirts, Branded Jeans. |
| **3. Winter Collection** | শীত পোশাক (Woolmark) | Shawl, Sweater, Chadar, Cardigan, Jacket, Fancy Stole, Woolen Kurti & Top, Blanket. |
| **4. Home & Bedding** | ঘর সাজাবার সামগ্রী ও শয্যাদ্রব্য | Bedding (Bedsheets, Pillows, Dohars/Blankets) & Furnishing (Curtains, Cushion Covers, Table/Sofa Linen). |

---

## 3. Aesthetic Direction: "Alta, Kora Silk & Antique Zari"

### Anti-AI-Slop Manifesto (Strict Rules)
Do **NOT** make this look like a generic AI-generated e-commerce template:
* **NO** generic SaaS purple/blue gradients, neon glows, or sterile white-and-gray boxes.
* **NO** robotic stock-icon-in-a-circle feature grids.
* **YES** to **Editorial Bangaliana Luxury**: inspired by Kolkata's textile heritage, *boihut*-style literary warmth, handloom weave textures, and tactile printmaking.
* **YES** to **Bilingual Rhythm**: English display typography paired naturally with authentic Bengali script (*"বৈচিত্র্যময় শাড়ি"*, *"সাজ ও সজ্জার ঐতিহ্যে গড়া"*). Never translate awkwardly—let Bengali carry the emotional soul and English carry crisp navigation/specs.

### Color System (OKLCH / Hex Tokens)
* **Background (`--background`):** `#FAF5EC` — *Kora Silk / Warm Ivory* (never sterile `#FFFFFF`)
* **Secondary Surface (`--secondary`):** `#F0E6D2` — *Raw Tussar / Parchment*
* **Card Surface (`--card`):** `#FDFBF7` — *Soft Muslin*
* **Primary Brand (`--primary`):** `#8E1B24` — *Deep Alta / Parampara Maroon* (hover: `#A9202B`, vibrant accent: `#B8202E`)
* **Zari Gold Accent (`--zari`):** `#D49B35` / `#E2A83A` — *Antique Zari / Mustard Gold*
* **Text Ink (`--foreground`):** `#1C1A17` — *Kajal / Ink Black*
* **Muted Ink (`--muted-foreground`):** `#5C5346` — *Warm Sepia*
* **Borders (`--border`):** `#DFD3BE` — *Woven Thread*

### Typography Pairing (`next/font/google`)
* **Display Serif (English):** `Fraunces` (optical size, soft) — editorial headings, hero statements, luxury warmth.
* **Body Sans (English):** `Work Sans` — clean, highly legible UI, prices, specs, filters.
* **Bengali Display / Literary:** `Tiro Bangla` — poetic Bengali headlines, heritage quotes, section kickers.
* **Bengali UI / Sans:** `Hind Siliguri` (400, 500, 600, 700) — crisp Bengali navigation, badges, product tags.

### Signature Handcrafted Utilities (Custom CSS)
1. **`.paper-weave`:** Subtle dot/linen-weave radial texture over `#FAF5EC` so the page feels like handloom paper/fabric.
2. **`.kantha-stitch`:** A 2px horizontal dashed stitch divider (`linear-gradient(90deg, currentColor 0 6px, transparent 6px)`) used to separate editorial sections gently.
3. **`.saree-paar`:** Double-line frame inspired by traditional Bengali saree borders (`border: 1.5px solid var(--primary)` + inset double hairline).
4. **`.zari-shimmer`:** Subtle, tasteful metallic gold sheen on hover for **Bandhan Benarasi** bridal cards.

### Responsive & Motion Craft (Mobile + Desktop)
* **Mobile-First Thumb Ergonomics:** Sticky bottom quick-bar on mobile (Home, Shop, Departments, Cart, Call/WhatsApp), horizontal snap-scroll carousels for saree categories, 44px+ touch targets, collapsible filter drawers.
* **Desktop Editorial Scale:** Max container `1440px`–`1600px`, generous whitespace, asymmetric 2-column hero, sticky product gallery on PDP.
* **Tasteful Motion:** Staggered fade-up on hero load, smooth tab indicator slides, gentle 1.03x image zoom inside `overflow-hidden` saree frames, subtle parallax on the Belghoria heritage section. Respect `prefers-reduced-motion`.

---

## 4. Visual Assets Mapping (From `Images/` Folder)

Copy/optimize the client's real assets into `public/images/` and map them as follows:
* **Logo:** `WhatsApp Image 2026-12-20 at 7.48.56 AM.jpeg` (Clean Parampara™ logo) & `Home page or Landing page.jpeg` (Maroon + Gold oval heritage crest).
* **Silk Mark Badge:** `WhatsApp Image 2026-12-20 at 7.49.02 AM.jpeg` (`SILK MARK — ১০০ ভাগ খাঁটি`).
* **Bandhan Benarasi Motif:** `WhatsApp Image 2026-12-20 at 7.49.00 AM.jpeg` (Red pot/motka Bengali calligraphy logo) + `Parampara Biya 20X8 ft hoarding copy.jpg.jpeg` (Bridal Benarasi models).
* **Hero & Saree Collection Photos:**
  * `WhatsApp Image 2026-12-20 at 7.48.10 AM.jpeg` (Orange/black silk saree)
  * `WhatsApp Image 2026-12-20 at 7.48.12 AM.jpeg` (Olive-green/maroon Matka/Tussar silk)
  * `BARSHA KANCHI 1.jpg.jpeg` (Wine-maroon & gold Kanchipuram)
  * `BARSHA MATKA.jpg.jpeg` (Tribal/Batik Matka)
  * `BARSHA PINK NET.jpg.jpeg` / `WhatsApp Image 2026-12-20 at 7.48.15 AM.jpeg` (Pink embroidered net saree)
  * `24'' 24 '' (8).jpg.jpeg` (Red bridal & olive Jamdani)
  * `Parampara 20X10 ft Sale hoardibg A.jpg.jpeg` (Red/white cotton/tant saree)
* **Departmental & Seasonal Visuals:**
  * `Parampara Birth day card design OUT SIDE 2018.jpg.jpeg` (Readymade Kurti, Lehenga, Shirts, Jeans, Bedding, Furnishing references)
  * `Parampara 20X10 ft winter hoarding A 2019.jpg.jpeg` & `Parampara 20X10 ft winter hoarding psd copy.jpg.jpeg` (Winter Woolmark wear)
  * `W20ft H10ft beng.jpg SERA BANGALI.jpeg` (Durga Puja / Sera Bangali festive campaign)
  * `AANKO CHITRO FLEX W 2 ft H 3 ft.jpg.jpeg` (Community drawing competition heritage)

---

## 5. Complete Sitemap & Page-by-Page Specification

Every page must feel cohesive, linked together, and smoothly navigable.

### Page 1: Homepage (`/`)
**Goal:** Instantly communicate *"30-year-old Belghoria Bangaliana Departmental Store — Sarees at the heart, complete family & home lifestyle around it."*
1. **Announcement Bar:** Rotating slim maroon/gold bar: *"30 Years of Trust • Silk Mark 100% Pure • Bandhan Benarasi Bridal Studio • 64/1A Feeder Road, Belghoria"*.
2. **Header (Sticky, Glassy Ivory):**
   * Left: Parampara™ Bengali/English crest.
   * Center Nav: `Sarees`, `Bandhan Benarasi`, `Readymade`, `Winter`, `Home & Bedding`, `Our Story`.
   * Right: Search trigger (`⌘K` / modal), Wishlist count, Cart drawer trigger.
   * Mobile: Clean hamburger drawer + sticky bottom bar.
3. **Hero Section:**
   * Left: Bengali kicker (*"সাজ ও সজ্জার ঐতিহ্যে গড়া • ৩০ বছরের বিশ্বাস"*), Editorial Fraunces H1 (*"Where every weave carries a Bengal."*) + Bengali subhead (*"ঐতিহ্য ও আধুনিকতার মেলবন্ধন"*), dual CTAs (`Explore Sarees` + `Visit Belghoria Store`), and 3 trust pills (`Silk Mark Certified`, `30 Years Legacy`, `Belghoria Flagship`).
   * Right: Interactive cascading editorial collage of 3–4 real Parampara saree shoots with subtle float/tilt hover, `Silk Mark` seal, and `Bandhan Benarasi` tag.
4. **Quick Category Strip (Horizontal Scroll on Mobile):**
   * Visual pills linking directly to `/shop?category=...`: `Benarasi`, `Jamdani`, `Kanchipuram`, `Tussar & Matka`, `Cotton & Tant`, `Kurtis & Lehenga`, `Menswear`, `Bedding & Home`, `Winter Wear`.
5. **House Brand Spotlight — বন্ধন বেনারসি (Bandhan Benarasi):**
   * Rich maroon-and-zari-gold editorial band featuring the Bandhan Benarasi motif, bridal story (*"বিয়েতে না বৌভাতে..."*), and a 4-card interactive slider of signature designer Benarasis.
6. **Departmental Store Showcase ("সাজ ও সজ্জার সম্পূর্ণ ভুবন"):**
   * Interactive 3-tab switcher: **Readymade Garments** (Kurti, Lehenga, Branded Shirts, T-Shirts, Jeans) | **Home & Bedding** (Bedsheets, Curtains, Cushions) | **Winter Collection** (Woolmark Shawls, Sweaters, Blankets). Each tab shows curated cards + a "Shop All in Department" CTA.
7. **Weaves & Authenticity Marquee:**
   * Smooth infinite marquee of Parampara's 17+ saree varieties (Dhakai, Korial, Garad, Bhagalpuri, Chanderi, Maheshwari, Assam Silk, etc.) + Silk Mark & Woolmark badges.
8. **Bestsellers & Festive Picks Grid:**
   * Filterable 8-item showcase (`All`, `Bridal`, `Festive`, `Daily Cotton`, `Home & Apparel`) with quick-view modal, wishlist heart, and add-to-cart.
9. **Belghoria Showroom Heritage Section:**
   * Editorial split layout celebrating **64/1A, Feeder Road, Belghoria (Beside Head Post Office)**, 30 years of *"গ্রাহকরাই আমাদের মূল কারিগর"*, store hours, one-tap Call (`033 2544 0942`), WhatsApp inquiry, and Google Maps link.
10. **Festivals & Community Strip:**
    * Highlighting Parampara's living culture: **Sharadiya Durga Puja**, **Chaitra Sale**, **Poila Boishakh / Anniversary**, and **Chhotoder Anka Protijogita (Kids' Art Contest)**.
11. **Footer:**
    * Deep ink/maroon editorial footer with `saree-paar` top border, department links, Belghoria address, phone, email, and Bengali sign-off.

### Page 2: Shop & Department Catalog (`/shop`)
* **URL Query Sync:** Supports `?department=sarees|readymade|winter|home` and `?category=...` and `?occasion=bridal|puja|daily`.
* **Desktop:** Left sticky filter sidebar (Department, Weave/Fabric, Occasion, Price Range, Silk Mark / Woolmark toggle) + Top sort bar (`Featured`, `Price: Low to High`, `Price: High to Low`, `Newest`).
* **Mobile:** Sticky filter/sort pill bar opening a sleek bottom sheet (`vaul`/Drawer).
* **Product Cards:** 3:4 portrait aspect ratio, subtle secondary-angle/zoom on hover, weave tag, price in `₹`, quick-add to cart, and wishlist toggle.

### Page 3: Product Detail Page (`/shop/[slug]`)
* **Left:** Sticky high-res gallery with zoom-on-hover and thumbnail strip.
* **Right:**
  * Breadcrumb (`Home > Sarees > Kanchipuram`), Silk Mark / Woolmark badge if applicable.
  * Product Title (English + Bengali subtitle), Price (`₹`), Stock/Showroom availability badge (*"Available at Belghoria Showroom & Online"*).
  * Variant selector (Colorway / Size for readymade).
  * Dual Action: **Add to Bag** (primary) + **Inquire on WhatsApp / Book Showroom Viewing** (secondary — crucial for high-value bridal sarees!).
  * Accordion Details: *Fabric & Weave*, *Blouse Piece / Dimensions*, *Care Instructions*, *30-Year Parampara Purity Guarantee*.
* **Below:** *"You May Also Like"* horizontal carousel.

### Page 4: Bandhan Benarasi Bridal Studio (`/bandhan-benarasi`)
* Dedicated luxury landing page for Parampara's signature house brand **বন্ধন বেনারসি**.
* Deep maroon & antique zari gold palette shift.
* Storytelling: *"নিজস্ব ডিজাইনে তৈরী হাতে বোনা ডিজাইনার বেনারসি"*, Bridal vs. Boubhat curation, Karigar craftsmanship notes, curated Benarasi gallery, and **"Book a Bridal Consultation at Belghoria"** interactive form/modal (frontend state confirmation).

### Page 5: Collections & Seasonal Campaigns (`/collections`)
* Editorial lookbook cards for: **Sharadiya Puja Edit**, **Bandhan Bridal**, **Chaitra Sale Specials**, **Winter Woolmark**, **Ghorer Saaj (Home & Bedding)**, and **Daily Tant & Cotton**.
* Clicking any collection routes to `/shop` pre-filtered for that collection.

### Page 6: Our Story & Belghoria Showroom (`/about`)
* Full bilingual story from [আমাদের কথা.pdf](file:///d:/Projects/parampara-next/%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%95%E0%A6%A5%E0%A6%BE.pdf) & [Details.md](file:///d:/Projects/parampara-next/Details.md).
* **30-Year Timeline** (From Variety Textile Agency's founding → 17th Anniversary 2018 → 30 Years of Trust).
* **Community & Culture Gallery** (Sera Bangali Puja, Kids' Drawing Competition).
* **Showroom Guide:** 64/1A Feeder Road, Belghoria, Kolkata – 700056, landmark, phone, timings, and interactive store-visit card.

### Page 7: Cart Drawer & Checkout (`/cart` & `/checkout`)
* **Slide-over Cart Drawer** accessible from any page + dedicated `/cart` page.
* **Checkout (`/checkout`):** Clean 2-column frontend checkout flow (Delivery Address vs. *Belghoria Showroom Pickup* option, Order Summary, Mock Payment/Order Confirmation screen with order number and Bengali thank-you note).

---

## 6. Linked Step-by-Step Build Sequence (For Vercel v0)

To avoid overwhelming v0 and to keep every piece handcrafted, build in **8 small, linked steps** (see `V0_PROMPTS.md` for copy-paste prompts):
1. **Step 1:** Design System, Fonts, CSS Utilities (`paper-weave`, `kantha-stitch`, `saree-paar`) & Mock Data (`src/lib/data.ts`).
2. **Step 2:** Global Shell — Announcement Bar, Sticky Header, Mobile Bottom Nav, Search Modal & Footer.
3. **Step 3:** Homepage Part A — Hero Section + Quick Category Strip + Weaves Marquee.
4. **Step 4:** Homepage Part B — Bandhan Benarasi Spotlight + Departmental Store Switcher (Readymade, Home, Winter).
5. **Step 5:** Homepage Part C — Bestsellers Grid + Belghoria Heritage Section + Festivals Strip.
6. **Step 6:** Shop Catalog (`/shop`) + Product Detail Page (`/shop/[slug]`).
7. **Step 7:** Bandhan Benarasi (`/bandhan-benarasi`), Collections (`/collections`) & Our Story (`/about`).
8. **Step 8:** Cart Context, Slide-over Cart Drawer, `/cart` & `/checkout` (with Showroom Pickup).
