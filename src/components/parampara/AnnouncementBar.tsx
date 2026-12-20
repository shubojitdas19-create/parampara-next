"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/lib/data";

const MESSAGES = [
  {
    en: "30 Years of Trust • Silk Mark 100% Pure • Belghoria Flagship",
    bn: "সাজ ও সজ্জার ঐতিহ্যে গড়া • ৩০ বছরের বিশ্বাস",
  },
  {
    en: "Bandhan Benarasi Bridal Studio • Handwoven Designer Katan",
    bn: "বিয়েতে না বৌভাতে? বন্ধন ছাড়া কোনও বেনারসি কেনা নেই",
  },
  {
    en: "Complete Departmental Store • Sarees, Readymade, Winter & Home",
    bn: "বৈচিত্র্যময় শাড়ি, রেডিমেড পোশাক, শীতপোশাক ও ঘর সাজাবার সম্ভার",
  },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = MESSAGES[index];

  return (
    <div className="relative z-40 border-b border-[#D49B35]/35 bg-[#8E1B24] px-3 py-2 text-[#FAF5EC] sm:px-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 text-xs">
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E2A83A]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex min-w-0 items-center gap-2 truncate"
            >
              <span className="truncate font-medium tracking-wide">{current.en}</span>
              <span className="hidden text-[#E2A83A] lg:inline">•</span>
              <span className="font-bangla hidden truncate font-medium text-[#F5E9CC] lg:inline">
                {current.bn}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <a
          href={STORE_INFO.phoneHref}
          className="flex shrink-0 items-center gap-1.5 font-semibold text-[#FAF5EC] transition-colors hover:text-[#E2A83A] tabular-nums"
        >
          <Phone className="h-3 w-3 text-[#E2A83A]" />
          <span>{STORE_INFO.phone}</span>
        </a>
      </div>
    </div>
  );
}
