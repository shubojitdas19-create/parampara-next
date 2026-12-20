"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp, ParallaxImage, Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";

const STATS = [
  { value: 30, suffix: "+", label: "Years in Belghoria", bn: "বছরের বিশ্বাস" },
  { value: 100, suffix: "%", label: "Silk Mark pure silk", bn: "খাঁটি সিল্ক" },
  { value: 9, suffix: "", label: "Signature weaves", bn: "ঐতিহ্যবাহী বুনন" },
];

export function BrandStory() {
  return (
    <section className="bg-[#FDFBF7] py-9 sm:py-12">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="text-center lg:col-span-6 lg:text-left">
          <SectionHeading
            align="center"
            className="lg:mx-0 lg:text-left"
            eyebrowBn="আমাদের গল্প"
            eyebrow="Since 1995"
            title={
              <>
                Three decades of dressing{" "}
                <span className="text-[#8E1B24] italic">Bengali families.</span>
              </>
            }
          />
          <p className="font-bangla mt-6 text-lg leading-relaxed font-semibold text-[#8E1B24] sm:text-xl">
            বিশ্বাস আর পরম্পরায় গড়া আমাদের পথচলা।
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5C5346]">
            From a single counter on Feeder Road to North Kolkata&apos;s most trusted
            saree house, Parampara has woven itself into weddings, Pujas and everyday
            celebrations, one family at a time.
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#DFD3BE] pt-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp
                    to={s.value}
                    suffix={s.suffix}
                    className="font-display text-4xl font-semibold text-[#8E1B24] sm:text-5xl"
                  />
                  <p className="font-bangla mt-1 text-sm font-bold text-[#1C1A17]">{s.bn}</p>
                  <p className="text-xs text-[#5C5346]">{s.label}</p>
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="link-underline mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8E1B24]"
          >
            Read our story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]">
            <ParallaxImage distance={40}>
              <Image
                src="/images/stitch/story-heritage-loom.png"
                alt="Handloom weaving heritage at Parampara"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ParallaxImage>
            <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-[#E2A83A]/60" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
