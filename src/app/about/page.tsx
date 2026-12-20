import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "@/lib/data";

export const metadata = {
  title: "Our 30-Year Story (আমাদের কথা) | Parampara (পরম্পরা)",
  description:
    "The 30-year heritage of Parampara (Variety Textile Agency) at 64/1A Feeder Road, Belghoria, Kolkata.",
};

const MILESTONES = [
  {
    year: "1996",
    title: "Variety Textile Agency Founded in Belghoria",
    desc: "Started with a singular promise: authentic handloom & silk sarees with honest pricing and personal family service.",
  },
  {
    year: "2002",
    title: "Parampara (পরম্পরা) & Bandhan Benarasi",
    desc: "Launched our signature Parampara identity and in-house Bandhan Benarasi bridal weaves, alongside Silk Mark certification.",
  },
  {
    year: "2010–2018",
    title: "Expansion into a Full Departmental Store",
    desc: "Added branded Readymade Garments, Woolmark Winter Wear, and Home Furnishing & Bedding, while hosting Belghoria's beloved kids' art contests.",
  },
  {
    year: "Today",
    title: "30 Years of Trust Across Generations",
    desc: "Serving three generations of Bengali families at 64/1A Feeder Road and now online across India.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
            আমাদের কথা • 30 Years of Heritage
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-5xl">
            &ldquo;Our customers are our true artisans.&rdquo;
          </h1>
          <p className="font-bangla-serif mt-4 text-xl leading-relaxed text-[#8E1B24]">
            আমরা &lsquo;পরম্পরা&rsquo;। আমাদের পরম্পরা হল, মানব সভ্যতার ইতিহাসে, পোশাকের সামাজিক গুরুত্বকে স্বীকার করে, সাজ-সজ্জার যে ঐতিহ্য তাকে ক্রমানুসারে এগিয়ে নিয়ে যাওয়া।
          </p>
          <p className="font-bangla mt-3 text-sm leading-relaxed text-[#5C5346]">
            এই পথে, ঐতিহ্য আর আধুনিকতাকে যুগের উপযোগী করে প্রকাশ করে চলেছি নিরন্তর। &lsquo;পরম্পরা&rsquo;-র ভুবন জুড়ে রয়েছে বৈচিত্র্যময় শাড়ি যা, ভারতীয় নারীর এক শাশ্বত পরম্পরা। সঙ্গে আছে, রেডিমেড পোশাক, আছে ঘর সাজাবার সামগ্রী ও শয্যাদ্রব্য। আর আছে, তিরিশ বছরের অভিজ্ঞতায় সমৃদ্ধ এক সুখকর পরিষেবা যা, বিশ্বাসের আধিপত্যে স্বভাবসিদ্ধ ভাবে পরিপূর্ণ।
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#5C5346]">
            Our legacy is built on recognizing the social power of clothing, paired with timeless heritage. Blending tradition with modernity, Parampara offers a diverse collection of Indian sarees, branded readymade garments, Woolmark winter wear, and home furnishings—backed by 30 years of trust.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="saree-paar relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F0E6D2]">
            <Image
              src="/images/stitch/story-heritage-loom.png"
              alt="Parampara 30-Year Weaving Heritage"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="kantha-stitch my-14 text-[#D49B35]" />

      {/* Timeline */}
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
          30-Year Journey in Belghoria
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-5"
            >
              <span className="font-display text-2xl font-bold text-[#8E1B24]">
                {m.year}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-[#1C1A17]">
                {m.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5346]">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Showroom & Contact Card */}
      <div className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-[#DFD3BE] bg-[#F0E6D2]/60 p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
            Visit Parampara ({STORE_INFO.parentEntity})
          </h2>
          <div className="mt-5 space-y-3 text-sm text-[#1C1A17]">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" />
              <span>
                {STORE_INFO.address} — <em>{STORE_INFO.landmark}</em>
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#8E1B24]" />
              <a href={STORE_INFO.phoneHref} className="font-semibold hover:text-[#8E1B24]">
                {STORE_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#8E1B24]" />
              <span>{STORE_INFO.emails.join(" • ")}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#8E1B24]" />
              <span>{STORE_INFO.hours}</span>
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-semibold text-[#1C1A17]">
              <ShieldCheck className="h-4 w-4 text-[#8E1B24]" />
              Silk Mark 100% Pure
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-semibold text-[#1C1A17]">
              <Award className="h-4 w-4 text-[#D49B35]" />
              Woolmark Certified
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 lg:col-span-5">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full bg-[#8E1B24] px-6 py-3.5 text-sm font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
          >
            Browse Online Store
          </Link>
          <Link
            href="/bandhan-benarasi#consultation"
            className="inline-flex items-center justify-center rounded-full border border-[#8E1B24] bg-[#FAF5EC] px-6 py-3.5 text-sm font-semibold text-[#8E1B24] hover:bg-[#F0E6D2]"
          >
            Book Bridal Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
