import React from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { STORE_INFO } from "@/lib/data";

export const metadata = {
  title: "Terms & Conditions | Parampara (পরম্পরা)",
  description:
    "Terms and conditions for shopping online or in-store at Parampara (Variety Textile Agency), Belghoria, Kolkata.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Reveal className="border-b border-[#DFD3BE] pb-6">
        <SectionHeading
          eyebrowBn="নিয়ম ও শর্তাবলী"
          eyebrow="Legal"
          title="Terms & Conditions"
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8 space-y-6 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-6 text-sm leading-relaxed text-[#4A4136] sm:p-10">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            1. About Parampara ({STORE_INFO.parentEntity})
          </h2>
          <p className="mt-2">
            This website is operated by <strong>{STORE_INFO.name} ({STORE_INFO.parentEntity})</strong>, located at {STORE_INFO.address}. By browsing our catalog, reserving bridal viewings, or placing an order, you agree to the terms below.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            2. Handloom &amp; Craft Authenticity
          </h2>
          <p className="mt-2">
            Many of our flagship sarees—including <strong>Bandhan Benarasi</strong>, Dhakai Jamdani, Garad, and Matka Tussar—are handwoven by master artisans. Minor variations in weave, slub, or zari tension are hallmarks of genuine handloom craftsmanship rather than defects. Pure silk items carry the <strong>Silk Mark</strong> seal, and certified woolens carry the <strong>Woolmark</strong> seal.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            3. Pricing, Offers &amp; Availability
          </h2>
          <p className="mt-2">
            All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Seasonal promotions such as <em>Chaitra Sale</em> or <em>Sharadiya Puja</em> offers apply for their specified dates and showroom terms. Because handloom pieces are often single-edition, availability is confirmed upon order review or WhatsApp verification.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            4. Photography &amp; Color Representation
          </h2>
          <p className="mt-2">
            We photograph our sarees and garments in natural and studio lighting to stay true to their real shades. Slight tonal differences may occur across mobile and desktop screens. You may request a live WhatsApp video draping before finalizing high-value bridal purchases.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            5. Governing Law &amp; Contact
          </h2>
          <p className="mt-2">
            These terms are governed by the laws of India with jurisdiction in Kolkata, West Bengal. For questions, call us at <strong>{STORE_INFO.phone}</strong> or write to <strong>{STORE_INFO.emails[1]}</strong>.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
