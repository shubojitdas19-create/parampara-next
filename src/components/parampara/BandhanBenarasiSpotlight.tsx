"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS } from "@/lib/data";

export function BandhanBenarasiSpotlight() {
  const bandhanItems = PRODUCTS.filter((p) => p.category === "Bandhan Benarasi");

  return (
    <section className="relative overflow-hidden border-b border-[#D49B35]/30 bg-gradient-to-br from-[#6B1018] via-[#8E1B24] to-[#560D14] py-14 text-[#FAF5EC] sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Story */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2A83A]/50 bg-[#FAF5EC]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E2A83A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Signature House Brand</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-[#E2A83A] bg-[#FAF5EC] p-1 shadow-md sm:h-20 sm:w-20">
                <Image
                  src="/images/bandhan-benarasi-logo.jpg"
                  alt="Bandhan Benarasi Logo"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <h2 className="font-bangla-serif text-3xl text-[#FAF5EC] sm:text-4xl">
                  বন্ধন বেনারসি
                </h2>
                <p className="font-display text-lg font-medium text-[#E2A83A] sm:text-xl">
                  Bandhan Benarasi
                </p>
              </div>
            </div>

            <p className="font-bangla mt-5 text-base leading-relaxed font-medium text-[#F5E9CC] sm:text-lg">
              &ldquo;বিয়েতে না বৌভাতে? একথার মানে এই, বন্ধন ছাড়া কোনও বেনারসি কেনা নেই।&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#DFD3BE]">
              Own-design, handwoven designer Benarasis created exclusively by Parampara&rsquo;s master weavers. Certified 100% pure silk with timeless kadwa zari artistry for your wedding & Boubhat.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/bandhan-benarasi"
                className="inline-flex items-center gap-2 rounded-full bg-[#E2A83A] px-6 py-3 text-xs font-bold text-[#1C1A17] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#FAF5EC]"
              >
                <span>Enter Bridal Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/bandhan-benarasi#consultation"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2A83A]/60 px-5 py-3 text-xs font-semibold text-[#FAF5EC] transition-colors hover:bg-[#FAF5EC]/10"
              >
                Book Belghoria Viewing
              </Link>
            </div>
          </Reveal>

          {/* Right Curated Benarasi Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {bandhanItems.map((item) => (
                <ProductCard key={item.id} product={item} dark />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
