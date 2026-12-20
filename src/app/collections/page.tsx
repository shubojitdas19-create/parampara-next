import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { TrousseauFinderModal } from "@/components/parampara/TrousseauFinderModal";
import { COLLECTIONS } from "@/lib/data";

export const metadata = {
  title: "Collections & Lookbooks | Parampara (পরম্পরা)",
  description:
    "Explore Parampara's seasonal lookbooks: Bandhan Bridal, Sharadiya Puja, Chaitra Sale, Winter Woolmark, Home & Bedding, and Readymade.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <Reveal className="border-b border-[#DFD3BE] pb-6">
        <SectionHeading
          eyebrowBn="উৎসব থেকে নিত্যদিনের সাজ"
          eyebrow="Seasonal Lookbooks"
          title="Curated Parampara Collections"
        >
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5C5346]">
            Every season in Bengal brings its own weave and warmth. Select a lookbook below to explore handpicked pieces across all four departments.
          </p>
          <div className="mt-5">
            <TrousseauFinderModal />
          </div>
        </SectionHeading>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col, idx) => (
          <Reveal key={col.slug} delay={idx * 0.06} y={12}>
            <Link
              href={col.href}
              className="saree-paar group flex h-full flex-col overflow-hidden rounded-2xl bg-[#FDFBF7] transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F0E6D2]">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#FAF5EC]/95 px-3 py-1 text-[11px] font-semibold text-[#8E1B24] shadow-xs">
                  {col.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-bangla text-xs font-semibold text-[#8E1B24]">
                    {col.titleBn}
                  </p>
                  <h2 className="font-display mt-1 text-xl font-semibold text-[#1C1A17]">
                    {col.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5346]">
                    {col.subtitle}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E1B24]">
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
