import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";

const CULTURAL_MOMENTS = [
  {
    title: "Sharadiya — Sera Bangali",
    bn: "বাঙালির সেরা উৎসব",
    desc: "Durga Puja edits in pure Garad, Jamdani and Kanchipuram.",
    image: "/images/stitch/lookbook-puja.png",
    href: "/shop?department=sarees&occasion=festive",
    className: "md:row-span-2 aspect-[4/5] md:aspect-auto",
  },
  {
    title: "Chaitra Sale Tradition",
    bn: "চৈত্র সেলের ঐতিহ্য",
    desc: "Annual Chaitra festivities with 5% to 50% seasonal value.",
    image: "/images/stitch/lookbook-chaitra.png",
    href: "/shop?department=sarees&occasion=daily",
    className: "aspect-[4/3]",
  },
  {
    title: "Community & Art Contests",
    bn: "আঁকো চৈত্র সাজ-পোশাকের রঙে",
    desc: "Thirty years of Belghoria gatherings, drawing contests and Poila Boishakh.",
    image: "/images/community-drawing-contest.jpg",
    href: "/about",
    className: "aspect-[4/3]",
  },
];

export function FestivalsStrip() {
  return (
    <section className="bg-[#FDFBF7] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrowBn="উৎসব ও সংস্কৃতি"
            eyebrow="Living Bengali Culture"
            title="Festivals & community heritage."
          />
          <Link
            href="/collections"
            className="link-underline inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#8E1B24] sm:self-auto"
          >
            Explore all lookbooks
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 md:grid-rows-2 lg:gap-6">
          {CULTURAL_MOMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className={item.className}>
              <Link
                href={item.href}
                className="group relative block h-full min-h-[240px] overflow-hidden rounded-[1.5rem] bg-[#F0E6D2] shadow-soft"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A0D13]/85 via-[#4A0D13]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF5EC] sm:p-7">
                  <p className="font-bangla text-lg font-bold text-[#F5E9CC]">{item.bn}</p>
                  <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#FAF5EC]/90">
                    {item.desc}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
