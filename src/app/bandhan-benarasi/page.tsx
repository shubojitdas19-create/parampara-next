"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ProductCard } from "@/components/parampara/ProductCard";
import { VideoDrapingModal } from "@/components/parampara/VideoDrapingModal";
import { PRODUCTS, STORE_INFO } from "@/lib/data";

export default function BandhanBenarasiPage() {
  const benarasis = PRODUCTS.filter((p) => p.category === "Bandhan Benarasi");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState("বিয়ে (Biye / Wedding)");
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setBooked(true);
    toast.success("Bridal Viewing Request Confirmed!", {
      description: `We look forward to welcoming ${name} at our Belghoria showroom.`,
    });
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#D49B35]/30 bg-gradient-to-br from-[#560D14] via-[#8E1B24] to-[#6B1018] py-9 text-[#FAF5EC] sm:py-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2A83A]/50 bg-[#FAF5EC]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E2A83A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Own-Design Handwoven Bridal Studio</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-xl border-2 border-[#E2A83A] bg-[#FAF5EC] p-1">
                <Image
                  src="/images/bandhan-benarasi-logo.jpg"
                  alt="Bandhan Benarasi"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="font-bangla-serif text-4xl text-[#FAF5EC] sm:text-5xl">
                  বন্ধন বেনারসি
                </h1>
                <p className="font-display text-xl text-[#E2A83A]">Bandhan Benarasi</p>
              </div>
            </div>

            <p className="font-bangla mt-6 text-lg font-medium text-[#F5E9CC] sm:text-xl">
              &ldquo;বিয়েতে না বৌভাতে? একথার মানে এই, বন্ধন ছাড়া কোনও বেনারসি কেনা নেই।&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#DFD3BE]">
              Every Bandhan Benarasi is conceived in-house at Parampara and handwoven by master karigars—from auspicious Sindoor-red Katan{" "}
              <span className="font-bangla font-semibold text-[#F5E9CC]">বিয়ে</span> (Biye) heirlooms to luminous rose-gold{" "}
              <span className="font-bangla font-semibold text-[#F5E9CC]">বৌভাত</span> (Boubhat) weaves.
            </p>
            <div className="mt-6">
              <VideoDrapingModal
                productTitle="Bandhan Benarasi Bridal Collection"
                triggerLabel="Schedule 15-Min Live Video Draping"
                triggerClassName="inline-flex items-center gap-2 rounded-full border border-[#E2A83A]/70 bg-[#FAF5EC]/10 px-5 py-2.5 text-xs font-semibold text-[#FAF5EC] transition-colors hover:bg-[#E2A83A] hover:text-[#1C1A17]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6">
            <div className="relative aspect-[5/2] overflow-hidden rounded-2xl border-2 border-[#E2A83A]/60 bg-[#7A1219] shadow-2xl">
              <Image
                src="/images/campaign-bandhan-bridal.jpg"
                alt="Bandhan Benarasi Bridal Collection"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Curated Collection */}
      <section className="mx-auto max-w-[1440px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <Reveal className="mb-7 text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#D49B35]" />
            <p className="font-bangla text-sm font-bold text-[#8E1B24]">
              নিজস্ব ডিজাইনে তৈরী হাতে বোনা ডিজাইনার বেনারসি
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#D49B35]" />
          </div>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
            Signature বিয়ে (Biye) &amp; বৌভাত (Boubhat) Edit
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {benarasis.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <ProductCard product={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="border-t border-[#DFD3BE] bg-[#F0E6D2]/60 py-9 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="saree-paar rounded-2xl bg-[#FDFBF7] p-6 sm:p-10">
            <div className="text-center">
              <Calendar className="mx-auto h-7 w-7 text-[#8E1B24]" />
              <h2 className="font-display mt-3 text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
                Book a Private Bridal Viewing
              </h2>
              <p className="font-bangla mt-1 text-sm text-[#8E1B24]">
                বেলঘরিয়া শোরুমে বিয়ে ও বৌভাতের বেনারসি দেখার জন্য আগাম সময় বুক করুন
              </p>
            </div>

            {booked ? (
              <div className="mt-8 rounded-xl border border-[#2E6B40]/30 bg-[#2E6B40]/5 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E6B40]" />
                <h3 className="font-display mt-3 text-xl font-semibold text-[#1C1A17]">
                  Appointment Reserved!
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5346]">
                  Thank you, <strong>{name}</strong>. Our bridal specialists at{" "}
                  <strong>{STORE_INFO.address}</strong> will reach out on{" "}
                  <strong>{phone}</strong> to confirm your {occasion} viewing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBooked(false);
                    setName("");
                    setPhone("");
                    setDate("");
                  }}
                  className="mt-5 rounded-full bg-[#8E1B24] px-6 py-2.5 text-xs font-semibold text-[#FAF5EC]"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Bride / Family Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Ananya Chatterjee"
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98300 XXXXX"
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    >
                      <option>বিয়ে (Biye / Wedding)</option>
                      <option>বৌভাত (Boubhat Reception)</option>
                      <option>আশীর্বাদ ও তত্ত্ব (Ashirbaad &amp; Trousseau)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#8E1B24] py-3.5 text-sm font-semibold text-[#FAF5EC] shadow-sm transition-colors hover:bg-[#A9202B]"
                >
                  Confirm Showroom Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
