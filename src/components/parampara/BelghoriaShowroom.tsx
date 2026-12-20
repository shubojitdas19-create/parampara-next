"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ParallaxImage, Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { STORE_INFO } from "@/lib/data";

export function BelghoriaShowroom() {
  return (
    <section className="bg-[#FAF5EC] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
            <ParallaxImage distance={36}>
              <Image
                src="/images/stitch/belghoria-showroom.png"
                alt="Parampara Belghoria flagship showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </ParallaxImage>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A0D13]/85 to-transparent p-5 pt-16 sm:p-7">
              <p className="font-bangla text-base font-bold text-[#FAF5EC] sm:text-lg">
                বেলঘরিয়া হেড পোস্ট অফিসের পাশে
              </p>
              <p className="text-xs text-[#F5E9CC] sm:text-sm">64/1A, Feeder Road, Kolkata – 700056</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <SectionHeading
            eyebrowBn="আমাদের ঠিকানা"
            eyebrow="Visit Us"
            title="Our Belghoria flagship showroom."
          />
          <p className="font-bangla-serif mt-5 text-lg leading-relaxed font-bold text-[#8E1B24]">
            &ldquo;গ্রাহকরাই আমাদের মূল কারিগর।&rdquo;
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#5C5346]">
            Families across North Kolkata, Belghoria, Dunlop and Dakshineswar have trusted{" "}
            <strong className="font-semibold text-[#1C1A17]">
              Parampara ({STORE_INFO.parentEntity})
            </strong>{" "}
            for bridal trousseau, Puja sarees and everyday family wardrobe.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-[#1C1A17]">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" />
              <span>
                {STORE_INFO.address} ({STORE_INFO.landmark})
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-[#8E1B24]" />
              <span>{STORE_INFO.hours}</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3 text-sm font-semibold text-[#FAF5EC] transition-colors hover:bg-[#A9202B]"
            >
              <Phone className="h-4 w-4" />
              Call {STORE_INFO.phone}
            </a>
            <a
              href={STORE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#8E1B24] px-6 py-3 text-sm font-semibold text-[#8E1B24] transition-colors hover:bg-[#8E1B24] hover:text-[#FAF5EC]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <Link
            href="/about"
            className="link-underline mt-6 inline-block text-sm font-semibold text-[#5C5346] hover:text-[#8E1B24]"
          >
            Read our 30-year story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
