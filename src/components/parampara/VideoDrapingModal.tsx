"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Video, X } from "lucide-react";
import { toast } from "sonner";
import { STORE_INFO } from "@/lib/data";

export function VideoDrapingModal({
  productTitle,
  triggerLabel = "Schedule 15-Min Live Video Draping",
  triggerClassName,
}: {
  productTitle?: string;
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState("Afternoon (12:00 PM – 4:00 PM)");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    toast.success("Video Draping Slot Requested!", {
      description: `Our Belghoria stylist will WhatsApp video-call ${phone}.`,
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOpen(true);
        }}
        className={
          triggerClassName ??
          "inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8E1B24]/35 bg-[#FDFBF7] px-6 py-3 text-xs font-semibold text-[#8E1B24] transition-colors hover:bg-[#F0E6D2]"
        }
      >
        <Video className="h-4 w-4" />
        <span>{triggerLabel}</span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#1C1A17]/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="saree-paar relative z-10 w-full max-w-md rounded-2xl bg-[#FAF5EC] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17]"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E6B40]" />
                  <h3 className="font-display mt-3 text-xl font-semibold text-[#1C1A17]">
                    Video Draping Scheduled
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5346]">
                    Thank you, <strong>{name}</strong>. Our Belghoria saree specialist will call you on{" "}
                    <strong>{phone}</strong> during your preferred slot ({slot}).
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-5 rounded-full bg-[#8E1B24] px-6 py-2.5 text-xs font-semibold text-[#FAF5EC]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="text-center">
                    <Video className="mx-auto h-7 w-7 text-[#8E1B24]" />
                    <p className="font-bangla mt-2 text-xs font-bold text-[#8E1B24]">
                      লাইভ ভিডিও কলে শাড়ি দেখুন
                    </p>
                    <h3 className="font-display mt-1 text-xl font-semibold text-[#1C1A17]">
                      Live Showroom Video Draping
                    </h3>
                    {productTitle && (
                      <p className="mt-1 text-xs text-[#5C5346]">
                        Previewing: <strong className="text-[#1C1A17]">{productTitle}</strong>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rituparna Sen"
                      className="mt-1 w-full rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98300 XXXXX"
                      className="mt-1 w-full rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Preferred Time Slot
                    </label>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#DFD3BE] bg-[#FDFBF7] px-3 py-2 text-sm focus:border-[#8E1B24] focus:outline-none"
                    >
                      <option>Morning (11:00 AM – 1:00 PM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (4:30 PM – 8:00 PM)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#8E1B24] py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
                  >
                    Request Video Call from Belghoria
                  </button>
                  <p className="text-center text-[11px] text-[#5C5346]">
                    Or call directly: {STORE_INFO.phone}
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
