"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

const OCCASIONS = [
  { id: "bridal", label: "বিয়ে ও বৌভাত (Biye & Boubhat)", desc: "Bridal Katan, Zari & Reception weaves" },
  { id: "festive", label: "শারদীয়া ও উৎসব (Puja & Festive)", desc: "Garad, Jamdani, Kanchipuram & Matka" },
  { id: "daily", label: "নিত্যদিনের ও চৈত্র (Daily & Summer)", desc: "Crisp Fulia Tant, Cotton & Batik" },
  { id: "winter", label: "শীতের উষ্ণতা (Winter Woolmark)", desc: "Jamawar Shawls, Sweaters & Cardigans" },
  { id: "home", label: "ঘর সাজানো (Home & Bedding)", desc: "Bedsheets, Curtains & Furnishings" },
];

export function TrousseauFinderModal({
  triggerLabel = "Trousseau & Occasion Guide",
  triggerClassName,
}: {
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(OCCASIONS[0].id);

  const handleGo = () => {
    setOpen(false);
    if (selected === "winter") router.push("/shop?department=winter");
    else if (selected === "home") router.push("/shop?department=home");
    else if (selected === "bridal") router.push("/shop?department=sarees&occasion=bridal");
    else if (selected === "festive") router.push("/shop?department=sarees&occasion=festive");
    else router.push("/shop?department=sarees&occasion=daily");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          triggerClassName ??
          "inline-flex items-center gap-2 rounded-full border border-[#D49B35] bg-[#FDFBF7] px-5 py-2.5 text-xs font-semibold text-[#8E1B24] shadow-2xs transition-colors hover:bg-[#F5E9CC]"
        }
      >
        <Compass className="h-4 w-4 text-[#D49B35]" />
        <span>{triggerLabel}</span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#1C1A17]/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="saree-paar relative z-10 w-full max-w-lg rounded-2xl bg-[#FAF5EC] p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close guide"
                className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="text-center">
                <Sparkles className="mx-auto h-6 w-6 text-[#D49B35]" />
                <p className="font-bangla mt-2 text-xs font-bold text-[#8E1B24]">
                  বিয়ের তত্ত্ব ও উৎসব গাইড
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#1C1A17]">
                  Find Your Occasion Edit
                </h3>
                <p className="mt-1 text-xs text-[#5C5346]">
                  Select what you are shopping for and we&rsquo;ll curate the right Parampara floor for you.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setSelected(occ.id)}
                    className={cn(
                      "w-full rounded-xl border p-3.5 text-left transition-all",
                      selected === occ.id
                        ? "border-[#8E1B24] bg-[#F0E6D2]/80 shadow-xs"
                        : "border-[#DFD3BE] bg-[#FDFBF7] hover:border-[#8E1B24]/40"
                    )}
                  >
                    <p className="font-bangla text-sm font-bold text-[#1C1A17]">
                      {occ.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C5346]">{occ.desc}</p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleGo}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8E1B24] py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
              >
                <span>Show Curated Pieces</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
