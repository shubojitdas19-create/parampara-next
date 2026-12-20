"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR, type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

export function QuickViewModal({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1A17]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="saree-paar relative z-10 grid max-h-[88dvh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-2xl bg-[#FAF5EC] shadow-2xl sm:grid-cols-12 sm:overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#FAF5EC]/95 text-[#1C1A17] shadow-sm hover:border-[#8E1B24]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-56 w-full shrink-0 bg-[#F0E6D2] sm:col-span-5 sm:h-auto sm:min-h-[380px]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, 280px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-4 sm:col-span-7 sm:p-6">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#8E1B24] uppercase">
                  {product.category} • {product.categoryBn}
                </p>
                <h3 className="font-display mt-1 pr-8 text-lg font-semibold text-[#1C1A17] sm:pr-0 sm:text-xl">
                  {product.title}
                </h3>
                <p className="font-bangla text-xs font-medium text-[#8E1B24] sm:text-sm">
                  {product.titleBn}
                </p>
                <p className="font-display mt-2 text-lg font-bold text-[#1C1A17] tabular-nums sm:text-xl">
                  {formatINR(product.price)}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C5346] sm:line-clamp-3">
                  {product.description}
                </p>

                {product.colors && product.colors.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[10px] font-semibold text-[#5C5346] uppercase">
                      Shade
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                            selectedColor === c
                              ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                              : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17]"
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-2.5">
                    <p className="text-[10px] font-semibold text-[#5C5346] uppercase">
                      Size
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedSize(s)}
                          className={cn(
                            "rounded-md border px-2.5 py-1 text-[11px] font-semibold",
                            selectedSize === s
                              ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                              : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17]"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, { color: selectedColor, size: selectedSize });
                    onClose();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8E1B24] py-2.5 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to Bag
                </button>
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#DFD3BE] bg-[#FDFBF7] py-2 text-xs font-semibold text-[#1C1A17] hover:border-[#8E1B24]"
                >
                  View Full Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
