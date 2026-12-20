# Parampara (পরম্পরা) — Step-by-Step Vercel v0 Prompts

> **How to use:** Feed these prompts to **Vercel v0** **one step at a time** in order. Attach `DESIGN.md` (or paste its relevant section) in Step 1, and in each subsequent step v0 will build directly on top of the previous step's files, tokens, and types.
> **Rule:** Strictly frontend only. No backend/database.

---

### Step 1: Design System, Typography & Mock Catalog Data
**Prompt for v0:**
> Read `DESIGN.md`. Set up the Next.js App Router foundation for **Parampara (পরম্পরা)** — a 30-year-old Bangaliana saree & lifestyle departmental store in Belghoria, Kolkata. Strictly frontend only.
> 1. Configure `app/layout.tsx` with `Fraunces`, `Work Sans`, `Tiro Bangla`, and `Hind Siliguri` from `next/font/google`.
> 2. Configure `app/globals.css` with the "Alta, Kora Silk & Antique Zari" color tokens (`#FAF5EC` background, `#F0E6D2` secondary, `#8E1B24` primary maroon/alta, `#D49B35` zari gold, `#1C1A17` ink) and custom utilities: `.paper-weave`, `.kantha-stitch`, and `.saree-paar`.
> 3. Create `src/lib/data.ts` with TypeScript types and rich, realistic mock data covering all 4 departments (`sarees`, `readymade`, `winter`, `home`), including **Bandhan Benarasi**, Kanchipuram, Dhakai Jamdani, Matka, Tussar, Cotton, Kurtis, Lehengas, Branded Menswear, Woolmark Winter Wear, and Home Bedding/Furnishing. Do not build pages yet—just the foundation and data.

---

### Step 2: Global Navigation Shell, Search & Footer
**Prompt for v0:**
> Using the design tokens and `src/lib/data.ts` from Step 1, build the global layout shell for **Parampara (পরম্পরা)**:
> 1. `AnnouncementBar`: Slim top bar highlighting 30 years of trust, Silk Mark 100% Pure, Bandhan Benarasi, and Belghoria Showroom.
> 2. `Header`: Sticky ivory glass navbar with the Parampara™ bilingual logo, desktop links (`Sarees`, `Bandhan Benarasi`, `Readymade`, `Winter`, `Home & Bedding`, `Our Story`), a working client-side Search modal (`⌘K` / click) that filters `src/lib/data.ts`, Wishlist badge, and Cart drawer trigger.
> 3. `MobileBottomNav`: Sticky mobile-only bottom bar (Home, Shop, Departments, Cart, Call `033 2544 0942`) with clean 44px+ touch targets.
> 4. `Footer`: Editorial maroon/ink footer with `.saree-paar` top border, department links, Belghoria address (`64/1A, Feeder Road, Belghoria, Kolkata – 700056, Beside Head Post Office`), phone, and emails.
> Render a temporary placeholder `<main>` in `app/page.tsx` so we can verify the shell on mobile and desktop.

---

### Step 3: Homepage Part A — Hero, Category Strip & Weaves Marquee
**Prompt for v0:**
> Build the top half of the Homepage (`app/page.tsx`) using our `DESIGN.md` aesthetic (handcrafted Bangaliana luxury, zero generic AI-template feel):
> 1. `Hero`: Asymmetric 2-column editorial hero. Left: Bengali kicker (*"সাজ ও সজ্জার ঐতিহ্যে গড়া • ৩০ বছরের বিশ্বাস"*), `Fraunces` H1 + `Tiro Bangla` subhead, dual CTAs (`Explore Sarees` → `/shop?department=sarees` and `Visit Belghoria Store` → `/about`), and 3 trust badges (`Silk Mark 100% Pure`, `30 Years Legacy`, `Woolmark Certified`). Right: Cascading collage of 3–4 saree cards with subtle staggered float animation, hover lift, and zari border accents.
> 2. `CategoryChips`: Horizontal snap-scroll pill strip on mobile / wrapped row on desktop linking to `/shop` for Benarasi, Jamdani, Kanchipuram, Tussar & Matka, Cotton, Kurtis & Lehenga, Menswear, Winter, and Home & Bedding.
> 3. `WeavesMarquee`: Smooth infinite marquee showcasing Parampara's 17+ saree weaves (Dhakai, Korial, Garad, Bhagalpuri, Chanderi, Maheshwari, Assam Silk, etc.) with Silk Mark & Woolmark seals.

---

### Step 4: Homepage Part B — Bandhan Benarasi & Departmental Store Showcase
**Prompt for v0:**
> Build the middle sections of the Homepage (`app/page.tsx`) and connect them cleanly below Step 3:
> 1. `BandhanBenarasiSpotlight`: A rich maroon-and-zari-gold editorial section dedicated to Parampara's house brand **বন্ধন বেনারসি (Bandhan Benarasi)** (*"নিজস্ব ডিজাইনে তৈরী হাতে বোনা ডিজাইনার বেনারসি"*), featuring the bridal motto (*"বিয়েতে না বৌভাতে..."*), a 4-card curated bridal carousel, and a CTA to `/bandhan-benarasi`.
> 2. `DepartmentalShowcase`: An interactive 3-tab departmental store showcase (*"সাজ ও সজ্জার সম্পূর্ণ ভুবন"*) with smooth tab transitions for **Readymade Garments** (Kurti, Lehenga, Branded Shirts, Jeans), **Home & Bedding** (Bedsheets, Curtains, Cushions), and **Winter Collection** (Woolmark Shawls, Sweaters, Blankets), each showing 4 product cards + a "Shop Department" link to `/shop?department=...`.

---

### Step 5: Homepage Part C — Bestsellers, Belghoria Heritage & Festivals
**Prompt for v0:**
> Complete the Homepage (`app/page.tsx`) below Step 4:
> 1. `BestsellersSection`: Filterable 8-product grid (`All`, `Bridal`, `Festive`, `Daily Cotton`, `Home & Apparel`) with 3:4 portrait cards, hover zoom, fabric/occasion tags, wishlist toggle, and Add to Bag action.
> 2. `BelghoriaShowroom`: Editorial heritage split section for **64/1A, Feeder Road, Belghoria, Kolkata – 700056** *(Beside Belghoria Head Post Office)* celebrating 30 years of *"গ্রাহকরাই আমাদের মূল কারিগর"*, store timings, one-tap Call (`033 2544 0942`), WhatsApp inquiry link, and directions button.
> 3. `FestivalsStrip`: Compact cultural strip celebrating Parampara's Sharadiya Durga Puja, Chaitra Sale, and community events (*Chhotoder Anka Protijogita*).

---

### Step 6: Shop Catalog (`/shop`) & Product Detail Page (`/shop/[slug]`)
**Prompt for v0:**
> Build the full interactive catalog and product detail experience (frontend-only, synced with URL query params and `src/lib/data.ts`):
> 1. `/shop` (`app/shop/page.tsx`): Reads `?department=`, `?category=`, and `?occasion=` from URL. Desktop sticky left filter sidebar (Department, Weave/Fabric, Occasion, Price Range, Silk Mark / Woolmark toggle) + sort dropdown. Mobile sticky filter bar opening a sleek bottom drawer. Responsive 2-col mobile / 3-4 col desktop product grid.
> 2. `/shop/[slug]` (`app/shop/[slug]/page.tsx`): Sticky image gallery on desktop, swipeable carousel on mobile; Silk Mark / Woolmark badge; Bengali + English title; price in `₹`; color/size variant selector; **Add to Bag** + **Inquire on WhatsApp** buttons; accordion for *Fabric & Weave*, *Dimensions / Blouse Piece*, *Care*, and *30-Year Purity Promise*; plus a *"You May Also Like"* carousel.

---

### Step 7: Brand Pages — `/bandhan-benarasi`, `/collections` & `/about`
**Prompt for v0:**
> Build the 3 dedicated editorial brand pages, linked from the Header, Hero, and Footer:
> 1. `/bandhan-benarasi`: Luxury bridal studio page in deep maroon & antique zari gold, showcasing Bridal vs. Boubhat Benarasi curation, Karigar craftsmanship notes, filtered Benarasi grid, and a frontend-only **"Book a Bridal Viewing at Belghoria"** modal/form with instant confirmation state.
> 2. `/collections`: Visual lookbook grid for Sharadiya Puja Edit, Bandhan Bridal, Chaitra Sale, Winter Woolmark, Ghorer Saaj (Home & Bedding), and Daily Tant & Cotton, each linking to pre-filtered `/shop` views.
> 3. `/about`: Parampara's 30-year story (Variety Textile Agency, Belghoria), bilingual heritage statement (*"আমাদের কথা"*), milestone timeline, community events gallery, and showroom directions card.

---

### Step 8: Cart Context, Slide-Over Bag Drawer, `/cart` & `/checkout`
**Prompt for v0:**
> Build the complete frontend shopping bag and checkout flow, wired to all "Add to Bag" and Wishlist buttons across the app:
> 1. `CartContext` (`src/context/CartContext.tsx` with `localStorage` persistence): Add, remove, update quantity, toggle wishlist, and compute subtotal.
> 2. `CartDrawer`: Slide-over bag drawer accessible from the Header and Mobile Bottom Nav, with item list, quantity steppers, and links to `/cart` and `/checkout`.
> 3. `/cart` & `/checkout`: Clean 2-column checkout supporting **Home Delivery** or **Belghoria Showroom Pickup (64/1A Feeder Road)**, order summary, and a polished frontend-only Order Confirmation view with order ID and a warm Bengali thank-you message.
