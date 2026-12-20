"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { QUICK_CATEGORIES } from "@/lib/data";

const CATEGORY_IMAGES: Record<string, string> = {
  "Bandhan Benarasi": "/images/stitch/bandhan-crimson-zari.png",
  Jamdani: "/images/stitch/bestseller-jamdani-ivory.png",
  Kanchipuram: "/images/saree-kanchipuram-wine.jpg",
  "Tussar & Matka": "/images/stitch/bestseller-tussar-kantha.png",
  "Cotton & Tant": "/images/stitch/bestseller-tant-cotton.png",
  "Kurtis & Lehenga": "/images/stitch/dept-winter-shawl.png",
  Menswear: "/images/stitch/dept-mens-shirt.png",
  "Winter Wear": "/images/stitch/dept-mens-denim.png",
  "Home & Bedding": "/images/stitch/dept-kurti-festive.png",
};

export function CategoryChips() {
  return (
    <section className="bg-[#FAF5EC] py-9 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrowBn="আপনার পছন্দের বুনন"
            eyebrow="Shop by Weave"
            title="Find your family's next favourite."
          />
        </Reveal>

        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 scrollbar-none sm:-mx-6 sm:mt-8 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-9">
          {QUICK_CATEGORIES.map((cat, i) => (
            <Reveal
              key={cat.label}
              delay={Math.min(i, 5) * 0.06}
              y={10}
              className="w-[42vw] max-w-[190px] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <Link href={cat.href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#F0E6D2] shadow-soft">
                  <Image
                    src={CATEGORY_IMAGES[cat.label] ?? "/images/saree-matka-tribal.jpg"}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 1024px) 42vw, 12vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A0D13]/80 via-[#4A0D13]/10 to-transparent" />
                  <span className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF5EC]/90 text-[#8E1B24] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-bangla text-base leading-tight font-bold text-[#FAF5EC]">
                      {cat.labelBn}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold tracking-wide text-[#F5E9CC]">
                      {cat.label}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
