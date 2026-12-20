"use client";

import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Fine Zari-gold scroll progress thread at the top of the viewport.
 */
export function ZariScrollThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#8E1B24] via-[#D49B35] to-[#8E1B24]"
      style={{ scaleX }}
    />
  );
}

/**
 * Editorial reveal animation for sections and headings.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.92, y: Math.min(y, 12) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Bilingual Navbar Label:
 * Displays English by default, and on hover smoothly rolls upward
 * to reveal the Bengali label with an antique zari underline accent.
 */
export function BilingualNavLabel({
  en,
  bn,
  active = false,
  className,
}: {
  en: string;
  bn: string;
  active?: boolean;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative inline-flex h-6 items-center overflow-hidden select-none",
        className
      )}
    >
      <motion.span
        animate={{ y: hovered ? "-100%" : "0%", opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block whitespace-nowrap"
      >
        {en}
      </motion.span>
      <motion.span
        aria-hidden={!hovered}
        animate={{ y: hovered ? "0%" : "100%", opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="font-bangla absolute inset-0 flex items-center justify-center whitespace-nowrap font-semibold text-primary"
      >
        {bn}
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ scaleX: hovered || active ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#D49B35]"
      />
    </span>
  );
}
