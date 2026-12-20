"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    bn: "বিয়ের বেনারসি এখান থেকেই নিয়েছি। কাজ আর দাম, দুটোই মনের মতো।",
    en: "I bought my wedding Benarasi here. The zari work and the price were both exactly right.",
    name: "Sreyashi D.",
    place: "Belghoria",
    occasion: "Bridal Benarasi",
  },
  {
    bn: "পুজোর শাড়ি, বাচ্চাদের জামা, বাড়ির চাদর, সবকিছু এক ছাদের নিচে।",
    en: "Puja sarees, kids' clothes and bedsheets, all under one roof. We have shopped here for years.",
    name: "Mitali R.",
    place: "Dunlop",
    occasion: "Family shopping",
  },
  {
    bn: "জামদানির কালেকশন দেখে অবাক হয়েছি। কর্মীরা খুব যত্ন করে দেখান।",
    en: "The Jamdani collection surprised me, and the staff took real care showing every piece.",
    name: "Anindita S.",
    place: "Dakshineswar",
    occasion: "Dhakai Jamdani",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = TESTIMONIALS.length;

  const go = useCallback((next: number) => setIndex((next + count) % count), [count]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => window.clearInterval(id);
  }, [paused, reduce, count]);

  const t = TESTIMONIALS[index];

  return (
    <section className="bg-[#F5E9CC]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <SectionHeading
            className="flex max-w-none flex-col items-center"
            eyebrowBn="গ্রাহকের কথা"
            eyebrow="Kind words"
            title="Families who keep coming back."
          />
        </Reveal>

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="group"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div className="relative rounded-[2rem] border border-[#DFD3BE] bg-[#FDFBF7] px-6 py-12 text-center shadow-soft sm:px-14 sm:py-16">
            <Quote
              aria-hidden="true"
              className="absolute top-6 left-1/2 h-8 w-8 -translate-x-1/2 text-[#D49B35]"
            />
            <div className="min-h-[15rem] pt-6 sm:min-h-[13rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote>
                    <p className="font-bangla-serif text-xl leading-relaxed font-bold text-[#8E1B24] sm:text-2xl">
                      {t.bn}
                    </p>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5C5346]">
                      {t.en}
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-[#1C1A17]">{t.name}</span>
                    <span className="text-[#5C5346]">
                      {" "}
                      · {t.place} · {t.occasion}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-[#8E1B24] transition-colors hover:border-[#8E1B24] hover:bg-[#8E1B24] hover:text-[#FAF5EC] focus-visible:ring-2 focus-visible:ring-[#8E1B24] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className="flex h-11 w-6 items-center justify-center focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-6 bg-[#8E1B24]" : "w-1.5 bg-[#D49B35]/60"
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-[#8E1B24] transition-colors hover:border-[#8E1B24] hover:bg-[#8E1B24] hover:text-[#FAF5EC] focus-visible:ring-2 focus-visible:ring-[#8E1B24] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
