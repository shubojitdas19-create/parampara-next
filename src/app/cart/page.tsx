"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/data";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="border-b border-[#DFD3BE] pb-5 text-center">
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
          <p className="font-bangla text-sm font-bold text-[#8E1B24] sm:text-base">
            আপনার শপিং ব্যাগ • Parampara Bag
          </p>
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
        </div>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
          Shopping Bag ({totalItems})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#DFD3BE] bg-[#FDFBF7] p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#8E1B24]" />
          <h2 className="font-display mt-4 text-xl font-semibold text-[#1C1A17]">
            Your bag is empty
          </h2>
          <p className="mt-2 text-xs text-[#5C5346]">
            Discover Silk Mark sarees, Bandhan Benarasi, readymade wear, and home furnishings.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3 text-xs font-semibold text-[#FAF5EC]"
          >
            Start Shopping
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex gap-4 rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-4"
              >
                <Link
                  href={`/shop/${item.product.slug}`}
                  className="relative h-28 w-22 shrink-0 overflow-hidden rounded-lg border border-[#DFD3BE] bg-[#F0E6D2]"
                >
                  <Image
                    src={item.product.image}
                    alt={item.product.title}
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/shop/${item.product.slug}`}
                        className="font-display text-base font-semibold text-[#1C1A17] hover:text-[#8E1B24]"
                      >
                        {item.product.title}
                      </Link>
                      <p className="font-bangla text-xs text-[#8E1B24]">
                        {item.product.titleBn}
                      </p>
                      {(item.selectedColor || item.selectedSize) && (
                        <p className="mt-1 text-xs text-[#5C5346]">
                          {[item.selectedColor, item.selectedSize].filter(Boolean).join(" • ")}
                        </p>
                      )}
                    </div>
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
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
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
                        className="px-2.5 py-1.5 hover:bg-[#F0E6D2]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold tabular-nums">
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
                        className="px-2.5 py-1.5 hover:bg-[#F0E6D2]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-display text-base font-bold text-[#1C1A17] tabular-nums">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="saree-paar rounded-xl bg-[#FDFBF7] p-6">
              <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2.5 border-b border-[#DFD3BE] pb-4 text-sm">
                <div className="flex justify-between text-[#5C5346]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1C1A17] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5346]">
                  <span>Delivery / Pickup</span>
                  <span className="font-semibold text-[#2E6B40]">Complimentary</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-base font-bold text-[#1C1A17]">
                <span>Estimated Total</span>
                <span className="font-display text-xl tabular-nums">{formatINR(subtotal)}</span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8E1B24] py-3.5 text-sm font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
