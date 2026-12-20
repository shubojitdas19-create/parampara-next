"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { STORE_INFO } from "@/lib/data";

export function BelghoriaShowroom() {
  return (
    <section className="border-b border-[#DFD3BE] bg-[#FAF5EC] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="saree-paar grid grid-cols-1 items-center gap-8 rounded-2xl bg-[#FDFBF7] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#DFD3BE] bg-[#F0E6D2]">
              <Image
                src="/images/stitch/belghoria-showroom.png"
                alt="Parampara Belghoria Flagship Showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-lg bg-[#1C1A17]/85 px-3.5 py-2 text-[#FAF5EC] backdrop-blur-xs">
                <p className="font-bangla text-xs font-semibold text-[#E2A83A]">
                  বেলঘরিয়া হেড পোস্ট অফিসের পাশে
                </p>
                <p className="text-[11px] text-[#DFD3BE]">64/1A, Feeder Road, Kolkata – 700056</p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
              আমাদের ঠিকানা ও ৩০ বছরের পরম্পরা
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-4xl">
              Visit Our Belghoria Flagship Showroom
            </h2>
            <p className="font-bangla-serif mt-3 text-lg text-[#8E1B24]">
              &ldquo;গ্রাহকরাই আমাদের মূল কারিগর — বিশ্বাসের আধিপত্যে স্বভাবসিদ্ধ পরিষেবা।&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5346]">
              For three decades, families across North Kolkata, Belghoria, Dunlop, and Dakshineswar have trusted{" "}
              <strong className="font-semibold text-[#1C1A17]">Parampara ({STORE_INFO.parentEntity})</strong> for bridal trousseau shopping, Puja sarees, and everyday family wardrobe &amp; home essentials.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-[#1C1A17]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" />
                <span>
                  {STORE_INFO.address} ({STORE_INFO.landmark})
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#8E1B24]" />
                <span>{STORE_INFO.hours}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
              >
                <Phone className="h-4 w-4" />
                Call {STORE_INFO.phone}
              </a>
              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8E1B24] bg-[#FAF5EC] px-5 py-3 text-xs font-semibold text-[#8E1B24] hover:bg-[#F0E6D2]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Store
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD3BE] px-5 py-3 text-xs font-semibold text-[#1C1A17] hover:bg-[#F0E6D2]"
              >
                Read Our 30-Year Story
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
