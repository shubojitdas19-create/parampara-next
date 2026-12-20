"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { BilingualNavLabel } from "@/components/motion/MotionPrimitives";
import { useCart } from "@/context/CartContext";
import { PRODUCTS, STORE_INFO, formatINR } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { en: "Sarees", bn: "শাড়ি", href: "/shop?department=sarees" },
  { en: "Bandhan Benarasi", bn: "বন্ধন বেনারসি", href: "/bandhan-benarasi" },
  { en: "Readymade", bn: "রেডিমেড", href: "/shop?department=readymade" },
  { en: "Winter", bn: "শীত পোশাক", href: "/shop?department=winter" },
  { en: "Home & Bedding", bn: "ঘর ও বেডিং", href: "/shop?department=home" },
  { en: "Collections", bn: "কালেকশন", href: "/collections" },
  { en: "Our Story", bn: "আমাদের কথা", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, wishlist, setIsDrawerOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.titleBn.includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-[#DFD3BE] bg-[#FAF5EC]/80 shadow-[0_8px_30px_-12px_rgba(60,20,20,0.25)] backdrop-blur-xl"
            : "border-[#DFD3BE]/70 bg-[#FAF5EC] backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:gap-3 sm:px-6 lg:px-8",
            scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
          )}
        >
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] transition-colors hover:border-[#8E1B24] hover:text-[#8E1B24] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <Link href="/" className="group flex shrink-0 items-center gap-2 sm:gap-2.5">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[#D49B35]/60 bg-[#FAF5EC] p-0.5 shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                <Image
                  src="/images/parampara-logo-transparent.png"
                  alt="Parampara (পরম্পরা) Logo"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-display text-base font-semibold tracking-tight text-[#1C1A17] sm:text-lg xl:text-xl">
                    Parampara
                  </span>
                  <span className="font-bangla-serif text-sm font-extrabold text-[#8E1B24] sm:text-base xl:text-lg">
                    পরম্পরা
                  </span>
                </div>
                <span className="font-bangla mt-0.5 hidden whitespace-nowrap text-[11px] font-semibold text-[#5C5346] xl:block">
                  সাজ ও সজ্জার ঐতিহ্যে গড়া • Belghoria
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Bilingual Animated Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-3.5 lg:flex xl:gap-5 2xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href.split("?")[0]) && !item.href.includes("?"));
              return (
                <Link
                  key={item.en}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap text-[13px] font-medium tracking-tight text-[#1C1A17] transition-colors hover:text-[#8E1B24] xl:text-sm",
                    isActive && "font-semibold text-[#8E1B24]"
                  )}
                >
                  <BilingualNavLabel en={item.en} bn={item.bn} active={isActive} />
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Wishlist (sm+), Bag */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-xs font-medium text-[#5C5346] transition-all hover:border-[#8E1B24] hover:text-[#1C1A17] sm:h-10 sm:w-auto sm:px-3"
              aria-label="Search store"
            >
              <Search className="h-4 w-4 text-[#8E1B24]" />
              <span className="hidden sm:inline 2xl:hidden">Search</span>
              <span className="hidden 2xl:inline">Search weaves...</span>
              <kbd className="hidden rounded bg-[#F0E6D2] px-1.5 py-0.5 text-[10px] font-semibold text-[#5C5346] xl:inline">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] transition-colors hover:border-[#8E1B24] hover:text-[#8E1B24] sm:inline-flex"
              aria-label="Wishlist"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D49B35] px-1 text-[10px] font-bold text-[#1C1A17]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-full bg-[#8E1B24] px-3 text-xs font-semibold text-[#FAF5EC] shadow-xs transition-all hover:bg-[#A9202B] sm:h-10 sm:gap-2 sm:px-4"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FAF5EC]/20 px-1 text-[10px] font-bold tabular-nums sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#1C1A17]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="paper-weave fixed inset-y-0 left-0 flex w-[85%] max-w-sm flex-col border-r border-[#DFD3BE] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#DFD3BE] bg-[#FAF5EC] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 overflow-hidden rounded-md border border-[#D49B35]/60 bg-[#FAF5EC]">
                    <Image
                      src="/images/parampara-logo-transparent.png"
                      alt="Parampara"
                      fill
                      sizes="36px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-[#1C1A17]">
                      Parampara <span className="font-bangla-serif text-[#8E1B24]">পরম্পরা</span>
                    </p>
                    <p className="font-bangla text-[11px] text-[#5C5346]">
                      ৩০ বছরের ঐতিহ্য • বেলঘরিয়া
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17]"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <p className="mb-3 px-2 text-[11px] font-semibold tracking-widest text-[#5C5346] uppercase">
                  Departments &amp; Heritage
                </p>
                <div className="space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.en}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-3 transition-colors hover:bg-[#F0E6D2]"
                    >
                      <div>
                        <span className="block text-sm font-semibold text-[#1C1A17]">
                          {item.en}
                        </span>
                        <span className="font-bangla block text-xs font-medium text-[#8E1B24]">
                          {item.bn}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#5C5346]" />
                    </Link>
                  ))}

                  <Link
                    href="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 transition-colors hover:bg-[#F0E6D2]"
                  >
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-[#8E1B24]" />
                      <span className="text-sm font-semibold text-[#1C1A17]">
                        Saved Wishlist ({wishlist.length})
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#5C5346]" />
                  </Link>
                </div>

                <div className="kantha-stitch my-6 text-[#D49B35]" />

                <div className="rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8E1B24]">
                    <MapPin className="h-4 w-4" />
                    <span>Belghoria Flagship Showroom</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5346]">
                    {STORE_INFO.address}
                  </p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#1C1A17] hover:text-[#8E1B24]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#8E1B24]" />
                    {STORE_INFO.phone}
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Instant Client-Side Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-[#1C1A17]/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-[#DFD3BE] bg-[#FAF5EC] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[#DFD3BE] bg-[#FDFBF7] px-4 py-3.5">
                <Search className="h-5 w-5 text-[#8E1B24]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Bandhan Benarasi, Jamdani, Kurti, Bedding, Shawl..."
                  className="w-full bg-transparent text-sm text-[#1C1A17] placeholder:text-[#5C5346] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-md p-1 text-[#5C5346] hover:bg-[#F0E6D2]"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-3">
                <p className="px-2 pb-2 text-[11px] font-semibold tracking-wider text-[#5C5346] uppercase">
                  {query ? `Matches (${searchResults.length})` : "Popular at Parampara"}
                </p>
                {searchResults.length === 0 ? (
                  <div className="py-10 text-center">
                    <Sparkles className="mx-auto h-6 w-6 text-[#D49B35]" />
                    <p className="mt-2 text-sm font-medium text-[#1C1A17]">
                      No exact match for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-[#5C5346]">
                      Try searching &ldquo;Benarasi&rdquo;, &ldquo;Matka&rdquo;, &ldquo;Kurti&rdquo;, or &ldquo;Woolmark&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(`/shop/${item.slug}`);
                        }}
                        className="flex items-center gap-3 rounded-lg border border-transparent p-2 text-left transition-colors hover:border-[#DFD3BE] hover:bg-[#FDFBF7]"
                      >
                        <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded border border-[#DFD3BE] bg-[#F0E6D2]">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1C1A17]">
                            {item.title}
                          </p>
                          <p className="font-bangla truncate text-[11px] text-[#8E1B24]">
                            {item.titleBn}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-[#5C5346] tabular-nums">
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
