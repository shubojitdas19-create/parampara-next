import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/lib/data";
import { WhatsAppSignup } from "@/components/parampara/WhatsAppSignup";

const linkClass =
  "inline-flex min-h-8 items-center text-sm text-[#4A4136] transition-colors hover:text-[#8E1B24] focus-visible:text-[#8E1B24] focus-visible:underline focus-visible:outline-none";

const DEPARTMENTS = [
  { label: "Sarees", bn: "শাড়ির ভুবন", href: "/shop?department=sarees" },
  { label: "Bandhan Benarasi", bn: "বন্ধন বেনারসি", href: "/bandhan-benarasi" },
  { label: "Readymade", bn: "রেডিমেড", href: "/shop?department=readymade" },
  { label: "Winter Wear", bn: "শীত পোশাক", href: "/shop?department=winter" },
  { label: "Home & Bedding", bn: "ঘর ও বেডিং", href: "/shop?department=home" },
];

const EXPLORE = [
  { label: "Seasonal Lookbooks", href: "/collections" },
  { label: "Our 30-Year Story", href: "/about" },
  { label: "Saved Wishlist", href: "/wishlist" },
  { label: "Shopping Bag", href: "/cart" },
];

export function Footer() {
  return (
    <footer className="saree-paar-top relative overflow-hidden border-t-4 border-[#8E1B24] bg-[#F3E9D6] pb-20 text-[#1C1A17] lg:pb-8">
      <div className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        {/* Top WhatsApp / Updates Strip */}
        <div className="flex flex-col items-center gap-6 border-b border-[#D49B35]/40 pb-8 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="max-w-xl">
            <p className="font-bangla text-base font-bold text-[#8E1B24] sm:text-lg">
              নতুন কালেকশনের খবর
            </p>
            <h2 className="font-display mt-1.5 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
              First look at new arrivals and festive offers.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4A4136] sm:text-sm">
              Join our WhatsApp list for new collections, Puja &amp; Chaitra offers, and showroom notices.
            </p>
          </div>
          <div className="w-full max-w-md lg:w-auto">
            <WhatsAppSignup />
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#D49B35]/60 bg-white p-1">
                <Image
                  src="/images/parampara-logo.jpg"
                  alt="Parampara logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <p className="font-bangla-serif text-3xl leading-none font-extrabold text-[#8E1B24]">
                  পরম্পরা
                </p>
                <p className="font-display mt-1 text-xs font-semibold tracking-[0.28em] text-[#1C1A17] uppercase">
                  Parampara
                </p>
              </div>
            </div>
            <p className="font-bangla mt-4 text-sm font-bold text-[#1C1A17]">
              {STORE_INFO.taglineBn}
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#4A4136] sm:text-sm">
              A 30-year Belghoria family store ({STORE_INFO.parentEntity}) for authentic weaves, Bandhan Benarasi bridal heirlooms, readymade fashion, and home furnishings.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#8E1B24]/30 bg-[#FDFBF7] px-3.5 py-1.5 text-xs font-semibold text-[#8E1B24]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Silk Mark &amp; Woolmark certified
            </div>
          </div>

          <nav aria-label="Departments" className="col-span-1 lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#8E1B24] uppercase sm:text-sm">
              Departments
            </h3>
            <ul className="mt-3 space-y-1">
              {DEPARTMENTS.map((d) => (
                <li key={d.label}>
                  <Link href={d.href} className={`${linkClass} text-xs sm:text-sm`}>
                    <span>{d.label}</span>
                    <span className="font-bangla ml-1.5 hidden font-bold text-[#8E1B24] sm:inline">
                      {d.bn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore" className="col-span-1 lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#8E1B24] uppercase sm:text-sm">
              Explore
            </h3>
            <ul className="mt-3 space-y-1">
              {EXPLORE.map((e) => (
                <li key={e.label}>
                  <Link href={e.href} className={`${linkClass} text-xs sm:text-sm`}>
                    {e.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} text-xs sm:text-sm`}
                >
                  Facebook
                </a>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 rounded-xl border border-[#DFD3BE] bg-[#FAF5EC]/70 p-4 lg:col-span-3 lg:border-0 lg:bg-transparent lg:p-0">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[#8E1B24] uppercase sm:text-sm">
              Belghoria showroom
            </h3>
            <ul className="mt-3 space-y-3 text-xs text-[#4A4136] sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <span>
                  {STORE_INFO.address}
                  <span className="mt-0.5 block text-[11px] text-[#5C5346]">
                    {STORE_INFO.landmark}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-8 items-center font-semibold text-[#1C1A17] hover:text-[#8E1B24]"
                >
                  {STORE_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1.5 h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <div className="flex flex-col">
                  {STORE_INFO.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className={`${linkClass} text-xs break-all sm:text-sm`}>
                      {email}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="kantha-stitch text-[#D49B35]/60" />

        <div className="flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-[#4A4136] sm:flex-row sm:text-left">
          <p>
            &copy; 1996–2026 Parampara ({STORE_INFO.parentEntity}). All rights reserved.
          </p>
          <p className="font-bangla text-sm font-bold text-[#8E1B24]">
            গ্রাহকরাই আমাদের মূল কারিগর
          </p>
        </div>
      </div>
    </footer>
  );
}
