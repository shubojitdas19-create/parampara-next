"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All Bestsellers" },
  { id: "bridal", label: "Bridal" },
  { id: "festive", label: "Festive Silks" },
  { id: "daily", label: "Daily Cotton" },
  { id: "lifestyle", label: "Home & Apparel" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function BestsellersSection() {
  const [filter, setFilter] = useState<FilterId>("all");

  const items = useMemo(() => {
    if (filter === "all") return PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
    if (filter === "lifestyle") {
      return PRODUCTS.filter((p) => p.department !== "sarees").slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.occasion === filter).slice(0, 8);
  }, [filter]);

  return (
    <section className="border-b border-[#DFD3BE] bg-[#F0E6D2]/40 py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
              ক্রেতাদের সেরা পছন্দ • Beloved Across Kolkata
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-4xl">
              Curated Bestsellers
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  filter === f.id
                    ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                    : "border-[#DFD3BE] bg-[#FDFBF7] text-[#5C5346] hover:border-[#8E1B24] hover:text-[#1C1A17]"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {items.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#8E1B24] bg-[#FAF5EC] px-7 py-3 text-sm font-semibold text-[#8E1B24] transition-colors hover:bg-[#8E1B24] hover:text-[#FAF5EC]"
          >
            <span>Browse Full Store Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
