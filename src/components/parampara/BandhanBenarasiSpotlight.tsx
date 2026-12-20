"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParallaxImage, Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS } from "@/lib/data";

export function BandhanBenarasiSpotlight() {
  const bandhanItems = PRODUCTS.filter((p) => p.category === "Bandhan Benarasi");

  return (
    <section className="bg-[#F5E9CC]/60 py-9 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Editorial panel */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full min-h-[520px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#8E1B24] shadow-soft">
              <ParallaxImage distance={36}>
                <Image
                  src="/images/stitch/bandhan-bridal-hero.png"
                  alt="Bride wearing a Bandhan Benarasi saree"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </ParallaxImage>
              <div className="absolute inset-0 bg-gradient-to-t from-[#6B1018] via-[#6B1018]/55 to-transparent" />
              <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-[#E2A83A]/60" />

              <div className="relative p-7 text-[#FAF5EC] sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-xl border-2 border-[#E2A83A] bg-[#FAF5EC] p-1">
                    <Image
                      src="/images/bandhan-benarasi-logo.jpg"
                      alt="Bandhan Benarasi logo"
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E2A83A] uppercase">
                    Signature House Brand
                  </p>
                </div>
                <h2 className="font-bangla-serif mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
                  বন্ধন বেনারসি
                </h2>
                <p className="font-display text-xl text-[#F5E9CC] italic">Bandhan Benarasi</p>
                <p className="font-bangla mt-4 text-base leading-relaxed font-bold text-[#FAF5EC] sm:text-lg">
                  &ldquo;বিয়েতে না বৌভাতে? বন্ধন ছাড়া কোনও বেনারসি কেনা নেই।&rdquo;
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/bandhan-benarasi"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E2A83A] px-6 py-3 text-sm font-bold text-[#1C1A17] transition-transform hover:scale-[1.03]"
                  >
                    Enter Bridal Studio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/bandhan-benarasi#consultation"
                    className="inline-flex items-center rounded-full border border-[#FAF5EC]/70 px-5 py-3 text-sm font-semibold text-[#FAF5EC] transition-colors hover:bg-[#FAF5EC]/15"
                  >
                    Book a Viewing
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Product rail */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-lg text-base leading-relaxed text-[#5C5346]">
                Own-design, handwoven Benarasis from Parampara&apos;s master weavers.
                Certified pure silk with timeless kadwa zari, crafted for your{" "}
                <span className="font-bangla font-semibold text-[#8E1B24]">বিয়ে</span> (Biye) and{" "}
                <span className="font-bangla font-semibold text-[#8E1B24]">বৌভাত</span> (Boubhat).
              </p>
            </Reveal>
            <div className="mt-6 flex snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto pb-3 scrollbar-none sm:grid sm:grid-cols-3 sm:overflow-visible">
              {bandhanItems.map((item, i) => (
                <Reveal
                  key={item.id}
                  delay={0.15 + i * 0.08}
                  y={10}
                  className="w-[64vw] max-w-[280px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
