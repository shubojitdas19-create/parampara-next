"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { PRODUCTS, STORE_INFO, formatINR, type Product } from "@/lib/data";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  textBn?: string;
  products?: Product[];
}

const QUICK_PROMPTS = [
  { id: "bridal", label: "Bridal Benarasi (বিয়ে)" },
  { id: "festive", label: "Puja & Festive Silks" },
  { id: "readymade", label: "Readymade & Winter" },
  { id: "home", label: "Home & Bedding" },
  { id: "showroom", label: "Showroom Address & Timings" },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    textBn: "নমস্কার! পরম্পরা (বেলঘরিয়া)-তে স্বাগতম।",
    text: "Namaskar! Welcome to Parampara's virtual concierge. Tap an option below or type what you're looking for—I'll recommend pieces and connect you straight to our store WhatsApp.",
  },
];

export function WhatsAppChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lastTopic, setLastTopic] = useState("General Saree & Store Inquiry");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const replyWithBot = (userText: string, topic: string, reply: Omit<ChatMessage, "id" | "sender">) => {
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
    }, 380);
  };

  const handleQuickPrompt = (id: string, label: string) => {
    if (id === "bridal") {
      replyWithBot(label, "Bandhan Benarasi Bridal Inquiry", {
        textBn: "বিয়ে ও বৌভাতের জন্য বন্ধন বেনারসি",
        text: "Here are our handwoven Bandhan Benarasi bridal & Boubhat favourites (100% pure silk). You can also book a 15-min live video draping!",
        products: PRODUCTS.filter((p) => p.category === "Bandhan Benarasi").slice(0, 3),
      });
    } else if (id === "festive") {
      replyWithBot(label, "Festive Silk Sarees Inquiry", {
        textBn: "সিল্ক মার্ক ১০০% খাঁটি শাড়ি",
        text: "Our Silk Mark certified Kanchipuram, Dhakai Jamdani, Garad & Matka silks are loved for Puja & family celebrations:",
        products: PRODUCTS.filter((p) => p.department === "sarees" && p.occasion === "festive").slice(0, 3),
      });
    } else if (id === "readymade") {
      replyWithBot(label, "Readymade & Winter Wear Inquiry", {
        textBn: "রেডিমেড ও উলমার্ক শীতপোশাক",
        text: "Parampara is a complete family departmental store! Explore branded Kurtis, Lehengas, Menswear & Woolmark Winter Wear:",
        products: PRODUCTS.filter((p) => p.department === "readymade" || p.department === "winter").slice(0, 3),
      });
    } else if (id === "home") {
      replyWithBot(label, "Home Furnishing & Bedding Inquiry", {
        textBn: "ছবির মত ঘর সাজান",
        text: "Explore 300TC handloom cotton bedsheets, jacquard curtains & cushion covers from our Home floor:",
        products: PRODUCTS.filter((p) => p.department === "home"),
      });
    } else {
      replyWithBot(label, "Belghoria Showroom Visit Inquiry", {
        textBn: "বেলঘরিয়া হেড পোস্ট অফিসের পাশে",
        text: `Visit us at ${STORE_INFO.address} (${STORE_INFO.landmark}). ${STORE_INFO.hours}. Call: ${STORE_INFO.phone}.`,
      });
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");

    const lower = q.toLowerCase();
    if (lower.includes("address") || lower.includes("location") || lower.includes("time") || lower.includes("belghoria")) {
      handleQuickPrompt("showroom", q);
      return;
    }

    const matched = PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.titleBn.includes(q) ||
        p.category.toLowerCase().includes(lower) ||
        p.fabric.toLowerCase().includes(lower) ||
        p.department.toLowerCase().includes(lower)
    ).slice(0, 3);

    if (matched.length > 0) {
      replyWithBot(q, `Search: ${q}`, {
        text: `I found ${matched.length} matching ${matched.length === 1 ? "piece" : "pieces"} in our catalog for "${q}":`,
        products: matched,
      });
    } else {
      replyWithBot(q, `Custom Query: ${q}`, {
        text: `Thank you for asking about "${q}". Our Belghoria showroom team can share live photos & prices directly on WhatsApp (${STORE_INFO.phone}).`,
      });
    }
  };

  const whatsappDirectUrl = `${STORE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Namaskar Parampara! I was exploring your website (${lastTopic}) and would like assistance.`
  )}`;

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed right-3.5 bottom-20 z-40 lg:right-6 lg:bottom-6">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close WhatsApp Assistant" : "Open WhatsApp Assistant"}
          className="group relative flex items-center gap-2.5 rounded-full border-2 border-[#D49B35]/70 bg-[#1F8B4C] px-4 py-3 text-white shadow-xl transition-transform hover:scale-105 active:scale-95"
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <MessageCircle className="h-5 w-5 fill-current" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-[#E2A83A] opacity-75" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#E2A83A]" />
          </span>
          <span className="hidden text-xs font-semibold tracking-wide sm:inline">
            WhatsApp Assistant
          </span>
        </button>
      </div>

      {/* Interactive Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-3 bottom-36 z-50 flex h-[72vh] max-h-[540px] w-[calc(100vw-24px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#DFD3BE] bg-[#FAF5EC] shadow-2xl lg:right-6 lg:bottom-22"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#560D14] to-[#8E1B24] px-4 py-3 text-[#FAF5EC]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#E2A83A]/70 bg-[#FAF5EC] p-0.5">
                    <Image
                      src="/images/parampara-logo-transparent.png"
                      alt="Parampara"
                      fill
                      sizes="36px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-display text-sm font-semibold">
                        Parampara Concierge
                      </p>
                      <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                    </div>
                    <p className="font-bangla text-[11px] text-[#F5E9CC]">
                      ২৪×৭ স্মার্ট হোয়াটসঅ্যাপ সহায়তা
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-full p-1 text-[#FAF5EC]/80 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Trial / Add-On Demo Notice */}
              <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#E2A83A]/50 bg-[#2A0A0E]/60 px-2.5 py-1.5 text-[10px] leading-snug text-[#F5E9CC]">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#E2A83A]" />
                <span>
                  <strong className="text-[#E2A83A]">TRIAL ADD-ON PREVIEW:</strong>{" "}
                  Optional AI + WhatsApp lead assistant (not in base package) — automates 24/7 saree queries &amp; routes ready buyers to your store WhatsApp.
                </span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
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
                        ? "max-w-[82%] rounded-2xl rounded-br-xs bg-[#8E1B24] px-3.5 py-2.5 text-[#FAF5EC] shadow-xs"
                        : "max-w-[90%] rounded-2xl rounded-bl-xs border border-[#DFD3BE] bg-[#FDFBF7] px-3.5 py-2.5 text-[#1C1A17] shadow-xs"
                    }
                  >
                    {m.textBn && (
                      <p className="font-bangla mb-1 text-[11px] font-bold text-[#8E1B24]">
                        {m.textBn}
                      </p>
                    )}
                    <p className="leading-relaxed">{m.text}</p>

                    {m.products && m.products.length > 0 && (
                      <div className="mt-2.5 space-y-2">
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
                  <div className="rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] px-3.5 py-2 text-[#5C5346]">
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
                    onClick={() => handleQuickPrompt(qp.id, qp.label)}
                    className="rounded-full border border-[#8E1B24]/30 bg-[#FDFBF7] px-2.5 py-1 text-[11px] font-semibold text-[#8E1B24] transition-colors hover:bg-[#8E1B24] hover:text-[#FAF5EC]"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
              <div ref={bottomRef} />
            </div>

            {/* Direct WhatsApp Handoff + Input */}
            <div className="border-t border-[#DFD3BE] bg-[#FDFBF7] p-2.5">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1F8B4C] py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#17703C]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Send Inquiry to Store WhatsApp ({STORE_INFO.phone})</span>
              </a>

              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Jamdani, Benarasi, Kurti..."
                  className="flex-1 rounded-full border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2 text-xs text-[#1C1A17] placeholder:text-[#5C5346] focus:border-[#8E1B24] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8E1B24] text-white hover:bg-[#A9202B]"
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
