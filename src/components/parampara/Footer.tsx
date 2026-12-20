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
    <footer className="saree-paar-top relative overflow-hidden border-t-4 border-[#8E1B24] bg-[#F3E9D6] pb-24 text-[#1C1A17] lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[#D49B35]/40 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-bangla text-lg font-bold text-[#8E1B24]">নতুন কালেকশনের খবর</p>
            <h2 className="font-display mt-2 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
              First look at new arrivals and festive offers.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4136]">
              Join our WhatsApp list. We share only new collections, Puja and Poila Baisakh
              offers, and showroom notices.
            </p>
          </div>
          <WhatsAppSignup />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D49B35]/60 bg-white p-1">
                <Image
                  src="/images/parampara-logo.jpg"
                  alt="Parampara logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bangla-serif text-4xl leading-none font-extrabold text-[#8E1B24]">
                  পরম্পরা
                </p>
                <p className="font-display mt-1.5 text-sm font-semibold tracking-[0.3em] text-[#1C1A17] uppercase">
                  Parampara
                </p>
              </div>
            </div>
            <p className="font-bangla mt-5 text-base font-bold text-[#1C1A17]">
              {STORE_INFO.taglineBn}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4A4136]">
              A Belghoria family store ({STORE_INFO.parentEntity}) for authentic weaves, Bandhan
              Benarasi bridal heirlooms, readymade fashion and home furnishings.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8E1B24]/30 bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[#8E1B24]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Silk Mark &amp; Woolmark certified
            </div>
          </div>

          <nav aria-label="Departments" className="col-span-1 lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-[#8E1B24] uppercase">
              Departments
            </h3>
            <ul className="mt-4 space-y-1">
              {DEPARTMENTS.map((d) => (
                <li key={d.label}>
                  <Link href={d.href} className={linkClass}>
                    {d.label}
                    <span className="font-bangla ml-2 font-bold text-[#8E1B24]">{d.bn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore" className="col-span-1 lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-[#8E1B24] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-1">
              {EXPLORE.map((e) => (
                <li key={e.label}>
                  <Link href={e.href} className={linkClass}>
                    {e.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  Facebook
                </a>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-[#8E1B24] uppercase">
              Belghoria showroom
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-[#4A4136]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <span>
                  {STORE_INFO.address}
                  <span className="mt-0.5 block text-xs text-[#5C5346]">
                    {STORE_INFO.landmark}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-8 items-center font-semibold text-[#1C1A17] hover:text-[#8E1B24]"
                >
                  {STORE_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-2 h-4 w-4 shrink-0 text-[#8E1B24]" aria-hidden="true" />
                <div className="flex flex-col">
                  {STORE_INFO.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className={`${linkClass} break-all`}>
                      {email}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="kantha-stitch text-[#D49B35]/60" />

        <div className="flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-[#4A4136] sm:flex-row sm:text-left">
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
