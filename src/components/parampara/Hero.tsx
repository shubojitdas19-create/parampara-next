"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Magnetic } from "@/components/motion/MotionPrimitives";

const TRUST_MARKS = ["Silk Mark Certified", "30 Years of Trust", "Woolmark Certified"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      ref={ref}
      className="grain relative isolate flex flex-col overflow-hidden bg-[#2A0A0E] text-[#FAF5EC] lg:min-h-[92svh]"
    >
      {/* Brand backdrop: deep maroon with warm glow and rotating alpana motif */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,#6B1A24_0%,#3A0F15_45%,#2A0A0E_80%)]" />
        <Image
          src="/images/stitch/hero-benarasi-editorial.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.06] mix-blend-screen"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] motion-reduce:animate-none sm:h-[920px] sm:w-[920px] lg:left-[38%]"
        >
          <svg viewBox="0 0 400 400" className="h-full w-full text-[#E2A83A]" fill="none">
            <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="155" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 5" />
            <circle cx="200" cy="200" r="82" stroke="currentColor" strokeWidth="0.9" />
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
                <path
                  d="M200 20 C212 52, 212 85, 200 112 C188 85, 188 52, 200 20 Z"
                  stroke="currentColor"
                  strokeWidth="0.85"
                />
                <circle cx="200" cy="14" r="2.5" fill="currentColor" />
              </g>
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={`inner-${i}`} transform={`rotate(${i * 45} 200 200)`}>
                <path
                  d="M200 120 Q218 150 200 180 Q182 150 200 120 Z"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              </g>
            ))}
          </svg>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center gap-10 px-5 pt-10 pb-10 sm:px-8 lg:flex-row lg:gap-8 lg:px-12 lg:pt-12 lg:pb-16">
        {/* Brand + message */}
        <motion.div
          style={{ y: textY }}
          className="flex w-full flex-col items-start motion-reduce:!transform-none lg:w-[55%]"
        >
          <motion.p
            {...fade(0.2)}
            className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-[#E2A83A] uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-[#E2A83A]" aria-hidden="true" />
            Belghoria, Kolkata &middot; Since 1995
          </motion.p>

          <motion.h1 {...fade(0.4)} className="mt-5">
            <span
              lang="bn"
              className="font-bangla-serif block text-[clamp(4.25rem,17vw,10.5rem)] leading-[1.15] font-extrabold text-[#E2A83A] drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
            >
              পরম্পরা
            </span>
            <span className="font-display mt-1 block text-[clamp(1.75rem,6vw,3.75rem)] leading-none font-semibold tracking-[0.32em] text-[#FAF5EC] uppercase">
              Parampara
            </span>
          </motion.h1>

          <motion.p
            {...fade(0.65)}
            lang="bn"
            className="font-bangla mt-6 text-xl font-bold text-[#FAF5EC] sm:text-3xl"
          >
            সাজ ও সজ্জার ঐতিহ্যে গড়া
          </motion.p>

          <motion.p
            {...fade(0.8)}
            className="mt-3 max-w-md text-base leading-relaxed text-[#FAF5EC]/80"
          >
            Handwoven sarees, bridal Bandhan Benarasi and a complete family wardrobe,
            from Belghoria&rsquo;s most trusted store.
          </motion.p>

          <motion.div
            {...fade(0.95)}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Magnetic className="max-sm:block">
              <Link
                href="/shop?department=sarees"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D49B35] px-8 py-4 text-sm font-semibold tracking-wide text-[#2A0A0E] transition-colors hover:bg-[#E2A83A] sm:w-auto"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF5EC]/40 px-7 py-4 text-sm font-semibold tracking-wide text-[#FAF5EC] transition-colors hover:border-[#FAF5EC] hover:bg-[#FAF5EC]/10"
            >
              <MapPin className="h-4 w-4 text-[#E2A83A]" />
              Visit Showroom
            </Link>
          </motion.div>
        </motion.div>

        {/* Product highlight */}
        <motion.div
          style={{ y: imageY }}
          className="relative flex w-full justify-center motion-reduce:!transform-none lg:w-[45%] lg:justify-end"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px]"
          >
            <div
              className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-[#D49B35]/50"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#3A0F15]">
              <Image
                src="/images/stitch/bandhan-bridal-hero.png"
                alt="Bride draped in a crimson and gold Bandhan Benarasi saree"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 400px"
                className="animate-ken-burns object-cover object-[center_15%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#2A0A0E]/70 to-transparent" />
            </div>

            <Link
              href="/bandhan-benarasi"
              className="group absolute right-2 bottom-6 left-2 flex items-center justify-between gap-3 rounded-xl border border-[#FAF5EC]/25 bg-[#2A0A0E]/75 px-4 py-3 backdrop-blur-md transition-colors hover:bg-[#2A0A0E]/90 sm:right-[-1.5rem] sm:left-auto sm:min-w-[250px] lg:bottom-10"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-[0.28em] text-[#E2A83A] uppercase">
                  Featured Collection
                </p>
                <p className="font-display text-lg leading-tight font-semibold">
                  Bandhan Benarasi
                </p>
                <p lang="bn" className="font-bangla text-sm font-bold text-[#FAF5EC]/85">
                  বিয়ের বেনারসি
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#E2A83A] transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom trust strip */}
      <motion.div
        {...fade(1.2)}
        className="border-t border-[#FAF5EC]/15 bg-[#2A0A0E]/60"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-1 text-[11px] font-semibold tracking-[0.2em] text-[#FAF5EC]/80 uppercase">
            {TRUST_MARKS.map((mark) => (
              <li key={mark} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-[#D49B35]" aria-hidden="true" />
                {mark}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
