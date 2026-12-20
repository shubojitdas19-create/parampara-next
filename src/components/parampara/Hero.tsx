"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, MapPin, ShieldCheck, Sparkles } from "lucide-react";

const HERO_CARDS = [
  {
    src: "/images/saree-kanchipuram-wine.jpg",
    title: "Kanchipuram Silk",
    bn: "কাঞ্চিপুরম সিল্ক",
    href: "/shop/wine-maroon-kanchipuram-silk",
    className: "col-span-6 row-span-2 aspect-[3/4]",
    delay: 0.15,
  },
  {
    src: "/images/stitch/hero-benarasi-editorial.png",
    title: "Bandhan Benarasi",
    bn: "বন্ধন বেনারসি",
    href: "/bandhan-benarasi",
    className: "col-span-6 aspect-[4/3]",
    delay: 0.25,
  },
  {
    src: "/images/saree-olive-matka-silk.jpg",
    title: "Handloom Matka",
    bn: "হ্যান্ডলুম মটকা",
    href: "/shop/olive-maroon-matka-tussar-silk",
    className: "col-span-6 aspect-[4/3]",
    delay: 0.35,
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#DFD3BE] bg-gradient-to-b from-[#FAF5EC] via-[#FAF5EC] to-[#F0E6D2]/60">
      {/* Subtle decorative kantha top thread */}
      <div className="kantha-stitch text-[#D49B35]/60" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D49B35]/60 bg-[#FDFBF7] px-3.5 py-1.5 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#8E1B24]" />
            <span className="font-bangla text-xs font-semibold text-[#8E1B24] sm:text-sm">
              সাজ ও সজ্জার ঐতিহ্যে গড়া • ৩০ বছরের বিশ্বাস
            </span>
          </div>

          <h1 className="font-display mt-5 text-[2.25rem] leading-[1.08] font-semibold tracking-tight text-[#1C1A17] sm:text-5xl lg:text-[3.5rem]">
            Where every weave{" "}
            <span className="relative inline-block text-[#8E1B24]">
              carries a Bengal
              <svg
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#D49B35]"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C 50 2, 110 13, 175 6 S 250 10, 298 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="font-bangla-serif mt-4 text-xl text-[#8E1B24] sm:text-2xl">
            ঐতিহ্য ও আধুনিকতার মেলবন্ধন — শাড়ি থেকে সংসারের সম্পূর্ণ সম্ভার
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C5346] sm:text-base">
            Belghoria&rsquo;s trusted family departmental store for 30 years. Discover{" "}
            <strong className="font-semibold text-[#1C1A17]">Silk Mark</strong> handwoven sarees, our signature{" "}
            <strong className="font-semibold text-[#1C1A17]">Bandhan Benarasi</strong> bridal studio, branded readymade garments, Woolmark winter wear, and home furnishings.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/shop?department=sarees"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8E1B24] px-7 py-3.5 text-sm font-semibold text-[#FAF5EC] shadow-sm transition-all hover:bg-[#A9202B] hover:shadow-md"
            >
              <span>Explore Sarees</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8E1B24]/40 bg-[#FDFBF7] px-6 py-3.5 text-sm font-semibold text-[#1C1A17] transition-colors hover:border-[#8E1B24] hover:bg-[#F0E6D2]"
            >
              <MapPin className="h-4 w-4 text-[#8E1B24]" />
              <span>Visit Belghoria Store</span>
            </Link>
          </div>

          {/* Trust Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#DFD3BE] pt-6">
            <div className="flex items-center gap-2 rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2">
              <div className="relative h-6 w-6 overflow-hidden rounded-xs">
                <Image
                  src="/images/silk-mark-badge.jpg"
                  alt="Silk Mark 100% Pure"
                  fill
                  sizes="24px"
                  className="object-contain"
                />
              </div>
              <span className="text-xs font-semibold text-[#1C1A17]">Silk Mark 100% Pure</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2">
              <Award className="h-4 w-4 text-[#D49B35]" />
              <span className="text-xs font-semibold text-[#1C1A17]">30 Years Legacy</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2">
              <ShieldCheck className="h-4 w-4 text-[#8E1B24]" />
              <span className="text-xs font-semibold text-[#1C1A17]">Woolmark Certified</span>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Collage */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            {HERO_CARDS.map((card) => (
              <motion.div
                key={card.title}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                className={card.className}
              >
                <Link
                  href={card.href}
                  className="saree-paar group relative block h-full w-full overflow-hidden rounded-xl bg-[#F0E6D2]"
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17]/80 via-[#1C1A17]/10 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 text-[#FAF5EC]">
                    <p className="font-bangla text-[11px] font-medium text-[#E2A83A]">
                      {card.bn}
                    </p>
                    <p className="font-display text-sm font-semibold sm:text-base">
                      {card.title}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
