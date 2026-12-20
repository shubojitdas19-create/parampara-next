"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Phone, ShoppingBag, Sparkles, Store } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, setIsDrawerOpen } = useCart();

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DFD3BE] bg-[#FAF5EC]/95 backdrop-blur-md lg:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-center px-1">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold",
            pathname === "/" ? "text-[#8E1B24]" : "text-[#5C5346]"
          )}
        >
          <Home className="h-4 w-4" />
          <span>Home</span>
        </Link>

        <Link
          href="/shop"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold",
            pathname.startsWith("/shop") ? "text-[#8E1B24]" : "text-[#5C5346]"
          )}
        >
          <Store className="h-4 w-4" />
          <span>Shop</span>
        </Link>

        <Link
          href="/bandhan-benarasi"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold",
            pathname === "/bandhan-benarasi" ? "text-[#8E1B24]" : "text-[#5C5346]"
          )}
        >
          <Sparkles className="h-4 w-4 text-[#D49B35]" />
          <span>Bandhan</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#5C5346]"
        >
          <div className="relative">
            <ShoppingBag className="h-4 w-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8E1B24] px-1 text-[9px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>

        <a
          href={STORE_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#8E1B24]"
        >
          <Phone className="h-4 w-4" />
          <span>Call</span>
        </a>
      </div>
    </nav>
  );
}
