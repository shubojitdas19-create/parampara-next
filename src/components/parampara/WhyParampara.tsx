import React from "react";
import Image from "next/image";
import { Award, Handshake, ShieldCheck, Snowflake } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";

const PILLARS = [
  {
    icon: ShieldCheck,
    bn: "সিল্ক মার্ক",
    title: "Silk Mark certified",
    body: "Every pure silk saree carries the Silk Mark label, so what you pay for is what you wear.",
  },
  {
    icon: Snowflake,
    bn: "উলমার্ক",
    title: "Woolmark winter wear",
    body: "Shawls, stoles and knits that meet Woolmark standards for warmth and wear.",
  },
  {
    icon: Handshake,
    bn: "বাছাই করা",
    title: "Handpicked by our family",
    body: "Weavers, mills and designs are chosen by the same family that has run the store since 1995.",
  },
  {
    icon: Award,
    bn: "৩০ বছরের বিশ্বাস",
    title: "30 years of trust",
    body: "Three generations of Belghoria households return for weddings, Pujas and everyday wear.",
  },
];

export function WhyParampara() {
  return (
    <section className="bg-[#FAF5EC] py-9 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrowBn="কেন পরম্পরা"
            eyebrow="Why Parampara"
            title={
              <>
                Trust you can <span className="text-[#8E1B24] italic">hold in your hands.</span>
              </>
            }
          />
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#DFD3BE] bg-[#DFD3BE] sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <li key={p.title} className="bg-[#FDFBF7]">
              <Reveal delay={i * 0.08} className="group flex h-full flex-col p-7 sm:p-8">
                {p.title === "Silk Mark certified" ? (
                  <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#D49B35]/60 bg-white p-1 transition-transform duration-500 group-hover:scale-110">
                    <Image
                      src="/images/silk-mark-badge.jpg"
                      alt="Silk Mark 100% Pure"
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </span>
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D49B35]/60 bg-[#F5E9CC] text-[#8E1B24] transition-transform duration-500 group-hover:scale-110">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                <p className="font-bangla mt-6 text-lg font-bold text-[#8E1B24]">{p.bn}</p>
                <h3 className="font-display mt-1 text-xl font-semibold text-[#1C1A17]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5346]">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
