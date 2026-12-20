import React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrowBn,
  eyebrow,
  title,
  className,
  children,
}: {
  eyebrowBn: string;
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-[#D49B35]" />
        <p className="font-bangla text-base font-bold text-[#8E1B24] sm:text-lg">
          {eyebrowBn}
          {eyebrow ? (
            <span className="ml-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#5C5346] uppercase">
              {eyebrow}
            </span>
          ) : null}
        </p>
      </div>
      <h2 className="font-display mt-3 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#1C1A17] sm:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  );
}
