import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/lib/data";

export function Footer() {
  return (
    <footer className="saree-paar-top mt-16 border-t-4 border-[#8E1B24] bg-[#1C1A17] pb-24 text-[#FAF5EC] lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-[#D49B35]/60 bg-white p-0.5">
                <Image
                  src="/images/parampara-logo.jpg"
                  alt="Parampara"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#FAF5EC]">
                  Parampara <span className="font-bangla-serif text-[#E2A83A]">পরম্পরা™</span>
                </p>
                <p className="font-bangla text-xs text-[#DFD3BE]">
                  {STORE_INFO.taglineBn}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#DFD3BE]">
              A 30-year-old Belghoria family departmental store ({STORE_INFO.parentEntity}) celebrating authentic Indian weaves, Bandhan Benarasi bridal heirlooms, readymade fashion, and home furnishings.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D49B35]/40 bg-[#FAF5EC]/5 px-3 py-1.5 text-[11px] font-medium text-[#E2A83A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Silk Mark & Woolmark Certified</span>
            </div>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#E2A83A] uppercase">
              Departments
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#DFD3BE]">
              <li>
                <Link href="/shop?department=sarees" className="hover:text-[#FAF5EC]">
                  Sarees (শাড়ির ভুবন)
                </Link>
              </li>
              <li>
                <Link href="/bandhan-benarasi" className="hover:text-[#FAF5EC]">
                  Bandhan Benarasi (বন্ধন বেনারসি)
                </Link>
              </li>
              <li>
                <Link href="/shop?department=readymade" className="hover:text-[#FAF5EC]">
                  Readymade Garments (রেডিমেড)
                </Link>
              </li>
              <li>
                <Link href="/shop?department=winter" className="hover:text-[#FAF5EC]">
                  Woolmark Winter Wear (শীত পোশাক)
                </Link>
              </li>
              <li>
                <Link href="/shop?department=home" className="hover:text-[#FAF5EC]">
                  Home & Bedding (ঘর ও বেডিং)
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#E2A83A] uppercase">
              Explore Parampara
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#DFD3BE]">
              <li>
                <Link href="/collections" className="hover:text-[#FAF5EC]">
                  Seasonal Lookbooks
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FAF5EC]">
                  Our 30-Year Story (আমাদের কথা)
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#FAF5EC]">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#FAF5EC]">
                  Shopping Bag & Pickup
                </Link>
              </li>
              <li>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FAF5EC]"
                >
                  Facebook Community
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#E2A83A] uppercase">
              Belghoria Showroom
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#DFD3BE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E2A83A]" />
                <span>
                  {STORE_INFO.address}
                  <span className="mt-0.5 block text-[11px] text-[#DFD3BE]/75">
                    ({STORE_INFO.landmark})
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E2A83A]" />
                <a href={STORE_INFO.phoneHref} className="font-semibold text-[#FAF5EC] hover:text-[#E2A83A]">
                  {STORE_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E2A83A]" />
                <div className="space-y-0.5">
                  <a href={`mailto:${STORE_INFO.emails[0]}`} className="block hover:text-[#FAF5EC]">
                    {STORE_INFO.emails[0]}
                  </a>
                  <a href={`mailto:${STORE_INFO.emails[1]}`} className="block hover:text-[#FAF5EC]">
                    {STORE_INFO.emails[1]}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="kantha-stitch my-8 text-[#D49B35]/50" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-[11px] text-[#DFD3BE]/80 sm:flex-row sm:text-left">
          <p>
            © 1996–2026 Parampara ({STORE_INFO.parentEntity}). All rights reserved.
          </p>
          <p className="font-bangla text-xs text-[#E2A83A]">
            গ্রাহকরাই আমাদের মূল কারিগর • Crafted for Bengal
          </p>
        </div>
      </div>
    </footer>
  );
}
