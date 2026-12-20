"use client";

import React from "react";
import Link from "next/link";
import { QUICK_CATEGORIES } from "@/lib/data";

export function CategoryChips() {
  return (
    <section className="border-b border-[#DFD3BE] bg-[#FDFBF7] py-4">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex snap-x snap-mandatory items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none lg:flex-wrap lg:justify-center lg:overflow-visible lg:pb-0">
          {QUICK_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group inline-flex shrink-0 snap-start items-center gap-2 rounded-full border border-[#DFD3BE] bg-[#FAF5EC] px-4 py-2 text-xs font-semibold text-[#1C1A17] transition-all hover:border-[#8E1B24] hover:bg-[#8E1B24] hover:text-[#FAF5EC]"
            >
              <span>{cat.label}</span>
              <span className="font-bangla text-[11px] font-medium text-[#8E1B24] transition-colors group-hover:text-[#F5E9CC]">
                {cat.labelBn}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
