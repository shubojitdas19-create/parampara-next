"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/data";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-[#1C1A17]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#DFD3BE] bg-[#FAF5EC] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DFD3BE] bg-[#FDFBF7] px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1A17]">
                  Your Shopping Bag{" "}
                  <span className="text-sm font-normal text-[#5C5346]">({totalItems})</span>
                </h2>
                <p className="font-bangla text-xs text-[#8E1B24]">
                  পরম্পরার সম্ভার • Belghoria & Pan-India Delivery
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DFD3BE] bg-[#FAF5EC] text-[#1C1A17] hover:border-[#8E1B24]"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#F0E6D2]">
                    <ShoppingBag className="h-7 w-7 text-[#8E1B24]" />
                  </div>
                  <p className="font-display mt-4 text-lg font-semibold text-[#1C1A17]">
                    Your bag is currently empty
                  </p>
                  <p className="font-bangla mt-1 text-xs text-[#5C5346]">
                    আমাদের শাড়ি ও উৎসবের কালেকশন থেকে আপনার পছন্দের পোশাক বেছে নিন।
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsDrawerOpen(false)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-5 py-2.5 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
                  >
                    Explore Sarees & Store
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-3.5 rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-3"
                    >
                      <Link
                        href={`/shop/${item.product.slug}`}
                        onClick={() => setIsDrawerOpen(false)}
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-[#DFD3BE] bg-[#F0E6D2]"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/shop/${item.product.slug}`}
                              onClick={() => setIsDrawerOpen(false)}
                              className="line-clamp-1 text-sm font-semibold text-[#1C1A17] hover:text-[#8E1B24]"
                            >
                              {item.product.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(
                                  item.product.id,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="text-[#5C5346] hover:text-[#B8202E]"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-bangla truncate text-[11px] text-[#8E1B24]">
                            {item.product.titleBn}
                          </p>
                          {(item.selectedColor || item.selectedSize) && (
                            <p className="mt-1 text-[11px] text-[#5C5346]">
                              {[item.selectedColor, item.selectedSize].filter(Boolean).join(" • ")}
                            </p>
                          )}
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#DFD3BE] bg-[#FAF5EC]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="px-2 py-1 text-[#1C1A17] hover:bg-[#F0E6D2]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="px-2 py-1 text-[#1C1A17] hover:bg-[#F0E6D2]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#1C1A17] tabular-nums">
                            {formatINR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#DFD3BE] bg-[#FDFBF7] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C5346]">Subtotal</span>
                  <span className="font-display text-lg font-semibold text-[#1C1A17] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#5C5346]">
                  Complimentary Belghoria Showroom Pickup or Pan-India courier at checkout.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center justify-center rounded-lg border border-[#8E1B24] px-4 py-2.5 text-xs font-semibold text-[#8E1B24] transition-colors hover:bg-[#F0E6D2]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8E1B24] px-4 py-2.5 text-xs font-semibold text-[#FAF5EC] transition-colors hover:bg-[#A9202B]"
                  >
                    Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
