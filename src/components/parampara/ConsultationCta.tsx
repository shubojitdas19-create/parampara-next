import React from "react";
import Image from "next/image";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { STORE_INFO } from "@/lib/data";

export function ConsultationCta() {
  return (
    <section className="bg-[#FAF5EC] py-6 pb-10 sm:py-8 sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#8E1B24] text-[#FAF5EC] shadow-soft">
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-16">
                <p className="font-bangla text-lg font-bold text-[#F5E9CC]">
                  বিয়ের শাড়ি বাছাই করতে চান?
                </p>
                <h2 className="font-display mt-3 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
                  Plan your trousseau with{" "}
                  <span className="text-[#E2A83A] italic">a personal consultation.</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5E9CC]">
                  Message us on WhatsApp or walk in. Our team will set aside Benarasi, Jamdani and
                  Kanchipuram options for your budget and date, so you can see them in person.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={STORE_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E2A83A] px-7 text-sm font-semibold text-[#1C1A17] transition-colors hover:bg-[#F0B94C] focus-visible:ring-2 focus-visible:ring-[#FAF5EC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#8E1B24] focus-visible:outline-none"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#F5E9CC]/70 px-7 text-sm font-semibold text-[#FAF5EC] transition-colors hover:bg-[#FAF5EC] hover:text-[#8E1B24] focus-visible:ring-2 focus-visible:ring-[#FAF5EC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#8E1B24] focus-visible:outline-none"
                  >
                    <Phone className="h-4 w-4" />
                    {STORE_INFO.phone}
                  </a>
                </div>

                <p className="mt-6 flex items-start gap-2 text-sm text-[#F5E9CC]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E2A83A]" />
                  <span>{STORE_INFO.hours}</span>
                </p>
              </div>

              <div className="relative min-h-72 lg:col-span-5 lg:min-h-full">
                <Image
                  src="/images/stitch/bandhan-bridal-hero.png"
                  alt="Bride in a maroon and gold Bandhan Benarasi saree holding a bouquet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_20%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#8E1B24] via-transparent to-transparent lg:bg-gradient-to-r"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
