import React from "react";
import { WEAVES_LIST } from "@/lib/data";

export function WeavesMarquee() {
  const doubled = [...WEAVES_LIST, ...WEAVES_LIST];

  return (
    <section
      aria-label="Signature Weaves and Departments"
      className="overflow-hidden border-b border-[#DFD3BE] bg-[#F0E6D2]/60 py-3.5"
    >
      <div className="animate-marquee flex w-max items-center gap-8 hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <div key={`${item.name}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8E1B24]" aria-hidden="true" />
            <span className="font-display text-sm font-medium text-[#1C1A17]">
              {item.name}
            </span>
            <span className="font-bangla text-xs font-semibold text-[#8E1B24]">
              ({item.bn})
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
