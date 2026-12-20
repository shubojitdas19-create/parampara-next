import React from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { STORE_INFO } from "@/lib/data";

export const metadata = {
  title: "Shipping & Showroom Pickup | Parampara (পরম্পরা)",
  description:
    "Delivery timelines across Kolkata & India and complimentary same-day pickup at our Belghoria showroom.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Reveal className="border-b border-[#DFD3BE] pb-6">
        <SectionHeading
          eyebrowBn="ডেলিভারি ও শোরুম পিকআপ"
          eyebrow="Fulfillment"
          title="Shipping &amp; Showroom Pickup"
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8 space-y-6 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-6 text-sm leading-relaxed text-[#4A4136] sm:p-10">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            1. Belghoria Showroom Pickup (Same-Day)
          </h2>
          <p className="mt-2">
            Reserve online and pick up your order in person at <strong>{STORE_INFO.address}</strong> ({STORE_INFO.landmark}) with zero shipping fees. Our team will have your folded sarees and garments ready for inspection.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            2. Kolkata &amp; West Bengal Delivery
          </h2>
          <p className="mt-2">
            Orders within Kolkata, North 24 Parganas, and Howrah are typically delivered within <strong>1–3 business days</strong> via trusted local courier partners.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            3. Pan-India Shipping
          </h2>
          <p className="mt-2">
            We ship across India within <strong>4–7 business days</strong> in moisture-protected, tamper-evident packaging so delicate silks and zari borders arrive safely.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
