import React from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/parampara/SectionHeading";
import { STORE_INFO } from "@/lib/data";

export const metadata = {
  title: "Return, Exchange & Refund Policy | Parampara (পরম্পরা)",
  description:
    "Return, exchange, and refund guidelines for sarees, readymade garments, winter wear, and home furnishings at Parampara.",
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Reveal className="border-b border-[#DFD3BE] pb-6">
        <SectionHeading
          eyebrowBn="বদল ও রিফান্ড নীতি"
          eyebrow="Customer Care"
          title="Return, Exchange &amp; Refund Policy"
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8 space-y-6 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-6 text-sm leading-relaxed text-[#4A4136] sm:p-10">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            1. 7-Day Exchange Window
          </h2>
          <p className="mt-2">
            Unworn, unwashed items with original Parampara tags, Silk Mark / Woolmark seals, and bill receipt intact are eligible for exchange within <strong>7 days</strong> of delivery or showroom purchase.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            2. Non-Returnable Conditions
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Sarees where the blouse piece has been detached, cut, or stitched, or where fall/pico has been added.</li>
            <li>Custom-altered readymade garments, lehengas, or items purchased during final clearance / Chaitra discount brackets.</li>
            <li>Used bedding or furnishing items without original packaging.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            3. Damaged or Wrong Item Received
          </h2>
          <p className="mt-2">
            If an item arrives damaged or differs from your order, please contact us within 48 hours on <strong>{STORE_INFO.phone}</strong> or WhatsApp with your bill/order number. We will arrange a priority replacement or full refund.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
            4. Showroom Inspection &amp; Refund Timeline
          </h2>
          <p className="mt-2">
            You may bring any eligible exchange directly to our Belghoria showroom ({STORE_INFO.address}) for instant store credit or exchange. Approved refunds for online payments are processed within 5–7 business days to the original payment method.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
