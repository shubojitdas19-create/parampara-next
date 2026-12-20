import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const CULTURAL_MOMENTS = [
  {
    title: "Sharadiya — Sera Bangali",
    bn: "বাঙালির সেরা উৎসব, উৎসবের সেরা বাঙালি আপনিও",
    desc: "Our iconic Durga Puja celebrations with pure Garad, Jamdani & Kanchipuram edits.",
    image: "/images/campaign-puja-sera-bangali.jpg",
    bg: "bg-[#B8141A]",
    href: "/shop?department=sarees&occasion=festive",
  },
  {
    title: "Chaitra Sale Tradition",
    bn: "নামমাত্র দামে সুতির শাড়ি নানা নামের",
    desc: "Annual Chaitra festivities offering 5% to 50% seasonal value across cotton & family wear.",
    image: "/images/campaign-chaitra-cotton.jpg",
    bg: "bg-[#F6EFE2]",
    href: "/shop?department=sarees&occasion=daily",
  },
  {
    title: "Community & Art Contests",
    bn: "আঁকো চৈত্র সাজ-পোশাকের রঙে",
    desc: "Over 30 years of Belghoria community gatherings, kids' drawing competitions & Poila Boishakh.",
    image: "/images/community-drawing-contest.jpg",
    bg: "bg-[#DDF7E8]",
    href: "/about",
  },
];

export function FestivalsStrip() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
              উৎসব ও সংস্কৃতি • Living Bengali Culture
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-4xl">
              Festivals &amp; Community Heritage
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E1B24] hover:underline sm:text-sm"
          >
            <span>Explore All Lookbooks</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CULTURAL_MOMENTS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] transition-all hover:border-[#8E1B24]/50 hover:shadow-md"
            >
              <div className={`relative aspect-[2/1] overflow-hidden ${item.bg}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="font-bangla text-xs font-semibold text-[#8E1B24]">
                  {item.bn}
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold text-[#1C1A17]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5346]">
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
