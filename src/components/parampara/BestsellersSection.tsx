"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All" },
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
    <section className="bg-[#FDFBF7] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrowBn="ক্রেতাদের সেরা পছন্দ"
            eyebrow="Beloved Across Kolkata"
            title="Curated bestsellers."
          />
          <div
            role="tablist"
            aria-label="Bestseller filters"
            className="-mx-4 flex gap-6 overflow-x-auto border-b border-[#DFD3BE] px-4 scrollbar-none sm:mx-0 sm:px-0"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative shrink-0 pb-3 text-sm font-semibold transition-colors",
                  filter === f.id ? "text-[#8E1B24]" : "text-[#5C5346] hover:text-[#1C1A17]"
                )}
              >
                {f.label}
                {filter === f.id && (
                  <motion.span
                    layoutId="bestseller-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-px h-[2.5px] bg-[#8E1B24]"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-6"
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="w-[62vw] max-w-[270px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-8 py-3.5 text-sm font-semibold text-[#FAF5EC] transition-all hover:bg-[#A9202B] hover:shadow-soft"
          >
            Browse Full Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
