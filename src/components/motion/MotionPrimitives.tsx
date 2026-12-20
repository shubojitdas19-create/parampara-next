"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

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
      initial={{ opacity: 0, y: y * 1.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word-by-word headline reveal; each word slides up from a mask.
 */
export function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.07,
  inView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
}) {
  const words = text.split(" ");
  const target = { y: "0%" };
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            {...(inView ? { whileInView: target, viewport: { once: true } } : { animate: target })}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for images (fills its parent).
 */
export function ParallaxImage({
  children,
  className,
  distance = 60,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -inset-y-[15%] will-change-transform motion-reduce:!transform-none"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Button/link wrapper that gently follows the cursor (desktop only).
 */
export function Magnetic({
  children,
  className,
  strength = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={cn("inline-block", className)}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Number that counts up once when scrolled into view.
 */
export function CountUp({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) {
      setValue(0);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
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
  return (
    <span
      className={cn(
        "group/nav relative inline-flex h-7 items-center overflow-hidden select-none",
        className
      )}
    >
      <span className="inline-block whitespace-nowrap transition-all duration-300 ease-out group-hover/nav:-translate-y-full group-hover/nav:opacity-0 group-focus-visible/nav:opacity-0">
        {en}
      </span>
      <span
        aria-hidden="true"
        className="font-bangla absolute inset-0 flex translate-y-full items-center justify-center font-bold whitespace-nowrap text-[#8E1B24] opacity-0 transition-all duration-300 ease-out group-hover/nav:translate-y-0 group-hover/nav:opacity-100"
      >
        {bn}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#D49B35] transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
        )}
      />
    </span>
  );
}
