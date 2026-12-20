"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Send, Sparkles, X } from "lucide-react";
import { PRODUCTS, STORE_INFO, formatINR, type Product } from "@/lib/data";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  textBn?: string;
  products?: Product[];
}

function WhatsAppLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.01 2.67c-7.36 0-13.34 5.97-13.34 13.33 0 2.35.61 4.65 1.78 6.67L2.57 29.33l6.84-1.79a13.28 13.28 0 0 0 6.6 1.76h.01c7.36 0 13.34-5.98 13.34-13.34 0-3.56-1.39-6.91-3.91-9.43a13.25 13.25 0 0 0-9.44-3.86Zm7.76 18.9c-.33.93-1.93 1.77-2.67 1.88-.68.1-1.54.15-2.49-.16-.58-.18-1.32-.43-2.27-.84-3.99-1.72-6.6-5.73-6.8-6-.2-.26-1.63-2.16-1.63-4.13 0-1.96 1.03-2.93 1.4-3.33.36-.4.8-.5 1.06-.5.27 0 .53 0 .76.01.25.01.58-.09.9.69.33.8 1.13 2.76 1.23 2.96.1.2.17.43.03.7-.13.26-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.4.41-.17.81.23.4 1.03 1.7 2.21 2.75 1.52 1.35 2.8 1.77 3.2 1.97.4.2.63.17.87-.1.23-.27 1-1.16 1.26-1.56.27-.4.53-.33.9-.2.36.13 2.33 1.1 2.73 1.3.4.2.66.3.76.46.1.17.1.97-.23 1.9Z" />
    </svg>
  );
}

const QUICK_PROMPTS = [
  { id: "bridal", label: "Bridal Benarasi" },
  { id: "festive", label: "Festive Silks" },
  { id: "under5k", label: "Under ₹5,000" },
  { id: "exchange", label: "Exchange & Purity" },
  { id: "showroom", label: "Store & Timings" },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    textBn: "নমস্কার! পরম্পরা (বেলঘরিয়া)-তে স্বাগতম।",
    text: "Namaskar! Ask me anything about sarees, readymade wear, winter woolens, home bedding, prices, exchange policy, or Belghoria showroom timings.",
  },
];

export function WhatsAppChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lastTopic, setLastTopic] = useState("General Store & Saree Inquiry");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const replyWithBot = (
    userText: string,
    topic: string,
    reply: Omit<ChatMessage, "id" | "sender">
  ) => {
    setLastTopic(topic);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: userText },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: "bot", ...reply },
      ]);
    }, 350);
  };

  const handleQuery = (raw: string, forcedId?: string) => {
    const q = raw.trim();
    const lower = q.toLowerCase();

    if (forcedId === "bridal" || /bridal|benarasi|biye|boubhat|wedding/.test(lower)) {
      replyWithBot(q, "Bandhan Benarasi Bridal Inquiry", {
        textBn: "বিয়ে ও বৌভাতের জন্য বন্ধন বেনারসি",
        text: "Our signature Bandhan Benarasi sarees are handwoven in pure Katan silk (Silk Mark certified). We also offer 15-min live video draping from Belghoria!",
        products: PRODUCTS.filter((p) => p.category === "Bandhan Benarasi").slice(0, 3),
      });
      return;
    }

    if (forcedId === "festive" || /festive|puja|jamdani|kanchi|garad|tussar|matka|silk/.test(lower)) {
      const specific = PRODUCTS.filter(
        (p) =>
          p.department === "sarees" &&
          (p.title.toLowerCase().includes(lower) ||
            p.category.toLowerCase().includes(lower) ||
            p.occasion === "festive")
      ).slice(0, 3);
      replyWithBot(q, "Festive Silk Sarees Inquiry", {
        textBn: "সিল্ক মার্ক ১০০% খাঁটি শাড়ি",
        text: "Here are our Silk Mark certified festive weaves—loved for Puja, receptions, and family gifting:",
        products: specific.length ? specific : PRODUCTS.filter((p) => p.occasion === "festive").slice(0, 3),
      });
      return;
    }

    if (forcedId === "under5k" || /under|budget|cheap|low|5000|2000|3000|price/.test(lower)) {
      const affordable = PRODUCTS.filter((p) => p.price <= 5000).slice(0, 3);
      replyWithBot(q, "Budget & Value Collection (Under ₹5,000)", {
        textBn: "সাধ্যের মধ্যে সেরা সম্ভার",
        text: "Yes! We have Fulia Tant cotton sarees starting at ₹1,650, branded kurtis, menswear, and home bedding under ₹5,000:",
        products: affordable,
      });
      return;
    }

    if (forcedId === "exchange" || /return|exchange|refund|pure|authentic|blouse|policy/.test(lower)) {
      replyWithBot(q, "Exchange & Authenticity Policy", {
        textBn: "৩০ বছরের বিশ্বাসের গ্যারান্টি",
        text: "Unworn items with original Parampara & Silk Mark/Woolmark tags (and uncut blouse piece) are eligible for a 7-day exchange at our Belghoria showroom or online.",
      });
      return;
    }

    if (forcedId === "showroom" || /address|location|where|belghoria|open|time|timing|hour|sunday|phone|call/.test(lower)) {
      replyWithBot(q, "Belghoria Showroom & Timings", {
        textBn: "বেলঘরিয়া হেড পোস্ট অফিসের পাশে",
        text: `We are at ${STORE_INFO.address} (${STORE_INFO.landmark}). ${STORE_INFO.hours}. Direct phone: ${STORE_INFO.phone}.`,
      });
      return;
    }

    if (/delivery|shipping|pickup|courier|cod/.test(lower)) {
      replyWithBot(q, "Delivery & Showroom Pickup", {
        text: "We offer same-day complimentary pickup at Belghoria, 1–3 day delivery in Kolkata, and 4–7 day Pan-India courier shipping.",
      });
      return;
    }

    if (/video|drape|draping|appointment|book/.test(lower)) {
      replyWithBot(q, "Live Video Draping Request", {
        textBn: "লাইভ ভিডিও কলে শাড়ি দেখুন",
        text: "You can schedule a 15-minute live WhatsApp video draping on any saree page or via our Bandhan Bridal Studio!",
      });
      return;
    }

    // General keyword search across all products
    const matched = PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.titleBn.includes(q) ||
        p.category.toLowerCase().includes(lower) ||
        p.fabric.toLowerCase().includes(lower) ||
        p.department.toLowerCase().includes(lower)
    ).slice(0, 3);

    if (matched.length > 0) {
      replyWithBot(q, `Product Search: ${q}`, {
        text: `Here is what I found for "${q}" across Parampara's departments:`,
        products: matched,
      });
    } else {
      replyWithBot(q, `Custom Query: ${q}`, {
        text: `Thanks for asking about "${q}"! Tap the green button below to send this directly to our Belghoria showroom WhatsApp (${STORE_INFO.phone}) for live photos & availability.`,
      });
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");
    handleQuery(q);
  };

  const whatsappDirectUrl = `${STORE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Namaskar Parampara! I was exploring your website (${lastTopic}) and would like assistance.`
  )}`;

  return (
    <>
      {/* Floating WhatsApp Launcher Button */}
      <div className="fixed right-3.5 bottom-20 z-40 lg:right-6 lg:bottom-6">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close WhatsApp Assistant" : "Open WhatsApp Assistant"}
          className="group relative flex h-12 w-12 items-center justify-center gap-2 rounded-full border-2 border-[#D49B35]/80 bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 active:scale-95 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <WhatsAppLogo className="h-6 w-6" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-[#FAF5EC] opacity-80" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#E2A83A]" />
          </span>
          <span className="hidden text-xs font-bold tracking-wide text-[#0B3B1E] sm:inline">
            WhatsApp Chat
          </span>
        </button>
      </div>

      {/* Mobile & Desktop Responsive Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-20 z-50 flex h-[min(74dvh,530px)] flex-col overflow-hidden rounded-2xl border border-[#DFD3BE] bg-[#FAF5EC] shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-22 sm:w-[380px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#075E54] via-[#128C7E] to-[#075E54] px-4 py-3 text-white">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs">
                    <WhatsAppLogo className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-display text-sm font-semibold">
                        Parampara WhatsApp AI
                      </p>
                      <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                    </div>
                    <p className="font-bangla text-[11px] text-white/90">
                      ২৪×৭ স্মার্ট শোরুম সহায়তা
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Trial / Add-On Demo Notice */}
              <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#E2A83A]/60 bg-black/25 px-2.5 py-1.5 text-[10px] leading-snug text-white/95">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#E2A83A]" />
                <span>
                  <strong className="text-[#E2A83A]">TRIAL ADD-ON PREVIEW:</strong>{" "}
                  Optional automated WhatsApp concierge (not in base package) — answers queries 24/7 &amp; forwards ready buyers to your store WhatsApp.
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#EFEAE2]/60 p-3 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.sender === "user" ? "flex justify-end" : "flex justify-start"
                  }
                >
                  <div
                    className={
                      m.sender === "user"
                        ? "max-w-[82%] rounded-2xl rounded-br-xs bg-[#075E54] px-3.5 py-2.5 text-white shadow-xs"
                        : "max-w-[90%] rounded-2xl rounded-bl-xs border border-[#DFD3BE] bg-white px-3.5 py-2.5 text-[#1C1A17] shadow-xs"
                    }
                  >
                    {m.textBn && (
                      <p className="font-bangla mb-1 text-[11px] font-bold text-[#8E1B24]">
                        {m.textBn}
                      </p>
                    )}
                    <p className="leading-relaxed">{m.text}</p>

                    {m.products && m.products.length > 0 && (
                      <div className="mt-2.5 space-y-1.5">
                        {m.products.map((prod) => (
                          <Link
                            key={prod.id}
                            href={`/shop/${prod.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2.5 rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] p-2 transition-colors hover:border-[#8E1B24]"
                          >
                            <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded bg-[#F0E6D2]">
                              <Image
                                src={prod.image}
                                alt={prod.title}
                                fill
                                sizes="40px"
                                className="object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[11px] font-semibold text-[#1C1A17]">
                                {prod.title}
                              </p>
                              <p className="text-[11px] font-bold text-[#8E1B24] tabular-nums">
                                {formatINR(prod.price)}
                              </p>
                            </div>
                            <ExternalLink className="h-3 w-3 shrink-0 text-[#5C5346]" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-[#DFD3BE] bg-white px-3.5 py-2 text-[#5C5346]">
                    Typing...
                  </div>
                </div>
              )}

              {/* Quick Prompts */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp.id}
                    type="button"
                    onClick={() => handleQuery(qp.label, qp.id)}
                    className="rounded-full border border-[#075E54]/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#075E54] transition-colors hover:bg-[#075E54] hover:text-white"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
              <div ref={bottomRef} />
            </div>

            {/* Direct WhatsApp Handoff + Query Input */}
            <div className="border-t border-[#DFD3BE] bg-white p-2.5">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] py-2 text-[11px] font-bold text-[#0B3B1E] transition-colors hover:bg-[#20BD5A]"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <span>Continue on Store WhatsApp ({STORE_INFO.phone})</span>
              </a>

              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask price, exchange, Jamdani, timings..."
                  className="flex-1 rounded-full border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2 text-xs text-[#1C1A17] placeholder:text-[#5C5346] focus:border-[#075E54] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-white hover:bg-[#128C7E]"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
