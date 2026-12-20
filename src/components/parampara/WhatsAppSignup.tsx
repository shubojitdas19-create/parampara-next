"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { STORE_INFO } from "@/lib/data";

export function WhatsAppSignup() {
  const [name, setName] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const who = name.trim() ? ` My name is ${name.trim()}.` : "";
    const text = encodeURIComponent(
      `Hello Parampara, please add me to your new arrivals and festive offers updates.${who}`
    );
    window.open(`${STORE_INFO.whatsappHref}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <label htmlFor="footer-name" className="sr-only">
        Your name
      </label>
      <div className="flex items-center gap-2 rounded-full border border-[#D49B35]/60 bg-[#FDFBF7] p-1.5 pl-5 focus-within:border-[#8E1B24] focus-within:ring-2 focus-within:ring-[#8E1B24]/20">
        <input
          id="footer-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          autoComplete="given-name"
          className="min-w-0 flex-1 bg-transparent text-sm text-[#1C1A17] placeholder:text-[#5C5346] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#8E1B24] px-5 text-sm font-semibold text-[#FAF5EC] transition-colors hover:bg-[#A9202B] focus-visible:ring-2 focus-visible:ring-[#8E1B24] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Join on WhatsApp
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
