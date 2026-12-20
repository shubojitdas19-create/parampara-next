import React from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { STORE_INFO } from "@/lib/data";

export const metadata = {
  title: "Privacy Policy | Parampara (পরম্পরা)",
  description:
    "How Parampara (Variety Textile Agency) handles customer contact details, bridal appointments, and order preferences.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Reveal className="border-b border-[#DFD3BE] pb-6">
        <SectionHeading
          eyebrowBn="গোপনীয়তা নীতি"
          eyebrow="Legal"
          title="Privacy Policy"
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8 space-y-6 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-6 text-sm leading-relaxed text-[#4A4136] sm:p-10">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you place an order, save items to your bag/wishlist, or book a Bandhan Benarasi bridal viewing, we only collect the details needed to serve you—such as your name, phone/WhatsApp number, delivery address, and occasion preferences.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            2. Local Browser Storage
          </h2>
          <p className="mt-2">
            Your shopping bag and wishlist are stored locally in your browser (<code>localStorage</code>) so your selections remain intact while you browse. We do not use intrusive third-party advertising trackers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            3. How We Use Your Details
          </h2>
          <p className="mt-2">
            Your contact information is used solely to confirm orders, coordinate Belghoria showroom pickups or courier deliveries, and—only if you opt in—share festive collection updates via WhatsApp. We never sell or rent customer data to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            4. Contact for Privacy Requests
          </h2>
          <p className="mt-2">
            To update or remove your contact details from our WhatsApp broadcast or showroom records, call <strong>{STORE_INFO.phone}</strong> or email <strong>{STORE_INFO.emails[1]}</strong>.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
