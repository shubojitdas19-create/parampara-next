import React from "react";
import { WEAVES_LIST } from "@/lib/data";

export function WeavesMarquee() {
  const doubled = [...WEAVES_LIST, ...WEAVES_LIST];

  return (
    <section
      aria-label="Signature Weaves and Departments"
      className="overflow-hidden bg-[#8E1B24] py-5 sm:py-6"
    >
      <div className="animate-marquee flex w-max items-center gap-10 hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <div key={`${item.name}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="flex items-baseline gap-3">
              <span className="font-display text-2xl font-medium text-[#FAF5EC] italic sm:text-3xl">
                {item.name}
              </span>
              <span className="font-bangla text-base font-bold text-[#E2A83A] sm:text-lg">
                {item.bn}
              </span>
            </span>
            <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-[#E2A83A]" />
          </div>
        ))}
      </div>
    </section>
  );
}
