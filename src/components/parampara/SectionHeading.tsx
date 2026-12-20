import React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrowBn,
  eyebrow,
  title,
  align = "center",
  className,
  children,
}: {
  eyebrowBn: string;
  eyebrow?: string;
  title: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  children?: React.ReactNode;
}) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          isCentered ? "justify-center" : "justify-start"
        )}
      >
        <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
        <p className="font-bangla text-sm font-bold text-[#8E1B24] sm:text-base">
          {eyebrowBn}
          {eyebrow ? (
            <span className="ml-2 font-sans text-[11px] font-semibold tracking-[0.18em] text-[#5C5346] uppercase">
              • {eyebrow}
            </span>
          ) : null}
        </p>
        {isCentered && (
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
        )}
      </div>
      <h2 className="font-display mt-2.5 text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-[#1C1A17] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {children}
    </div>
  );
}
