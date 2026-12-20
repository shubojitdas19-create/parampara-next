"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS } from "@/lib/data";

export default function WishlistPage() {
  const { wishlist } = useCart();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-[#DFD3BE] pb-6">
        <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
          আপনার পছন্দের তালিকা • Saved Pieces
        </p>
        <h1 className="font-display mt-1.5 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
          Your Parampara Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#8E1B24]" />
          <h2 className="font-display mt-4 text-xl font-semibold text-[#1C1A17]">
            No saved pieces yet
          </h2>
          <p className="mt-2 text-xs text-[#5C5346]">
            Tap the heart icon on any saree, readymade outfit, or home linen to save it here.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
          >
            <span>Explore Store</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
