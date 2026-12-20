"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { SectionHeading } from "@/components/parampara/SectionHeading";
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
    label: "Readymade",
    bn: "বড়দের হরেক পোশাক",
    subtitle: "Festive kurtis, bridal lehengas, branded menswear and stretch denim.",
  },
  {
    id: "home",
    label: "Home & Bedding",
    bn: "ঘর সাজানোর সামগ্রী",
    subtitle: "300TC handloom bedsheets, jacquard curtains, cushion covers and dohars.",
  },
  {
    id: "winter",
    label: "Winter",
    bn: "শীতের পোশাক",
    subtitle: "Woolmark Jamawar shawls, cable-knit sweaters, cardigans and blankets.",
  },
];

export function DepartmentalShowcase() {
  const [activeTab, setActiveTab] = useState<Department>("readymade");
  const currentTab = TABS.find((t) => t.id === activeTab)!;
  const items = PRODUCTS.filter((p) => p.department === activeTab);

  return (
    <section className="bg-[#FAF5EC] py-9 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-5 text-center">
          <SectionHeading
            eyebrowBn="সাজ ও সজ্জার সম্পূর্ণ ভুবন"
            eyebrow="Beyond Sarees"
            title="For the whole family, and the home."
          />

          <div role="tablist" aria-label="Departments" className="flex gap-6 border-b border-[#DFD3BE] sm:gap-8">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative pb-3 text-left transition-colors",
                    active ? "text-[#8E1B24]" : "text-[#5C5346] hover:text-[#1C1A17]"
                  )}
                >
                  <span className="font-bangla block text-base leading-tight font-bold">
                    {tab.bn.split(" ").slice(0, 2).join(" ")}
                  </span>
                  <span className="block text-xs font-semibold">{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="dept-tab-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-px h-[2.5px] bg-[#8E1B24]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="max-w-xl text-sm leading-relaxed text-[#5C5346] sm:text-base">
            {currentTab.subtitle}
          </p>
          <Link
            href={`/shop?department=${activeTab}`}
            className="link-underline inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#8E1B24]"
          >
            Shop {currentTab.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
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
      </div>
    </section>
  );
}
