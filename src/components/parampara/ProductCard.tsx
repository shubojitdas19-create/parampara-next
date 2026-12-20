"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { QuickViewModal } from "@/components/parampara/QuickViewModal";
import { formatINR, type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  dark = false,
  priority = false,
}: {
  product: Product;
  dark?: boolean;
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const saved = isWishlisted(product.id);

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border transition-all duration-300",
        dark
          ? "border-[#D49B35]/35 bg-[#5E1117]/60 text-[#FAF5EC] hover:border-[#E2A83A]"
          : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] hover:border-[#8E1B24]/50 hover:shadow-md"
      )}
    >
      {/* Portrait Image Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F0E6D2]">
        <Link href={`/shop/${product.slug}`} className="relative block h-full w-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle Top Badge */}
        {product.badge && (
          <span
            className={cn(
              "pointer-events-none absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase shadow-xs",
              product.badge === "Bandhan Signature" || product.badge === "Silk Mark"
                ? "bg-[#8E1B24]/90 text-[#FAF5EC] backdrop-blur-xs"
                : "bg-[#FAF5EC]/95 text-[#1C1A17] backdrop-blur-xs"
            )}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart & Quick View */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border transition-all",
              saved
                ? "border-[#8E1B24] bg-[#8E1B24] text-white"
                : "border-[#DFD3BE] bg-[#FAF5EC]/90 text-[#1C1A17] hover:border-[#8E1B24] hover:text-[#8E1B24]"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", saved && "fill-current")} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            aria-label={`Quick view ${product.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FAF5EC]/90 text-[#1C1A17] transition-all hover:border-[#8E1B24] hover:text-[#8E1B24]"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Hover Quick-Add on Desktop */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-1.5 rounded-lg bg-[#1C1A17]/90 py-2 text-xs font-semibold text-[#FAF5EC] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100 hover:bg-[#8E1B24] sm:flex"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <p
            className={cn(
              "text-[10px] font-semibold tracking-wider uppercase",
              dark ? "text-[#E2A83A]" : "text-[#8E1B24]"
            )}
          >
            {product.category}
          </p>
          <Link href={`/shop/${product.slug}`} className="mt-1 block">
            <h3 className="line-clamp-1 font-display text-sm font-semibold sm:text-base">
              {product.title}
            </h3>
          </Link>
          <p
            className={cn(
              "font-bangla mt-0.5 line-clamp-1 text-sm font-semibold",
              dark ? "text-[#F5E9CC]/85" : "text-[#5C5346]"
            )}
          >
            {product.titleBn}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold tabular-nums sm:text-base">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span
                className={cn(
                  "text-xs line-through tabular-nums",
                  dark ? "text-[#F5E9CC]/50" : "text-[#5C5346]/70"
                )}
              >
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:hidden",
              dark
                ? "bg-[#E2A83A] text-[#1C1A17]"
                : "bg-[#8E1B24] text-[#FAF5EC]"
            )}
          >
            <ShoppingBag className="h-3 w-3" />
            Add
          </button>
        </div>
      </div>

      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );
}
