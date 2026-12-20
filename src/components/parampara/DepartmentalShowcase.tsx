"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS, type Department } from "@/lib/data";
import { cn } from "@/lib/utils";

const TABS: {
  id: Department;
  label: string;
  bn: string;
  subtitle: string;
}[] = [
  {
    id: "readymade",
    label: "Readymade Garments",
    bn: "বড়দের হরেক পোশাক (সবই ব্র্যান্ডেড)",
    subtitle: "Festive Kurtis, Bridal Lehengas, Branded Menswear Shirts, T-Shirts & Stretch Denim.",
  },
  {
    id: "home",
    label: "Home & Bedding",
    bn: "ঘর সাজাবার সামগ্রী ও শয্যাদ্রব্য",
    subtitle: "300TC handloom bedsheets, jacquard curtains, cushion covers & dohars.",
  },
  {
    id: "winter",
    label: "Winter Collection",
    bn: "শীত পোশাক (উলমার্ক অনুমোদিত)",
    subtitle: "Woolmark Jamawar shawls, cable-knit sweaters, cardigans, jackets & blankets.",
  },
];

export function DepartmentalShowcase() {
  const [activeTab, setActiveTab] = useState<Department>("readymade");
  const currentTab = TABS.find((t) => t.id === activeTab)!;
  const items = PRODUCTS.filter((p) => p.department === activeTab);

  return (
    <section className="border-b border-[#DFD3BE] bg-[#FAF5EC] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
              সাজ ও সজ্জার সম্পূর্ণ ভুবন • Complete Departmental Store
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-4xl">
              Beyond Sarees: For Family &amp; Home
            </h2>
          </div>

          {/* Interactive Tabs */}
          <div className="flex w-full snap-x overflow-x-auto rounded-full border border-[#DFD3BE] bg-[#F0E6D2] p-1 lg:w-auto">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative shrink-0 snap-start rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm",
                    active ? "text-[#FAF5EC]" : "text-[#5C5346] hover:text-[#1C1A17]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="dept-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#8E1B24]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
              {currentTab.bn}
            </p>
            <p className="mt-0.5 text-xs text-[#5C5346] sm:text-sm">
              {currentTab.subtitle}
            </p>
          </div>
          <Link
            href={`/shop?department=${activeTab}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#8E1B24] hover:underline sm:text-sm"
          >
            <span>Shop {currentTab.label}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {items.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
