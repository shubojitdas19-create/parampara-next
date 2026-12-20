"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO, formatINR } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `PRM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generated);
    clearCart();
  };

  if (orderId) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="saree-paar rounded-2xl bg-[#FDFBF7] p-8 sm:p-10">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#2E6B40]" />
          <p className="font-bangla mt-4 text-base font-semibold text-[#8E1B24]">
            ধন্যবাদ! আপনার অর্ডার গৃহীত হয়েছে
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[#1C1A17]">
            Order Confirmed
          </h1>
          <p className="mt-2 text-sm text-[#5C5346]">
            Order Reference: <strong className="text-[#1C1A17]">{orderId}</strong>
          </p>
          <p className="mt-4 text-xs leading-relaxed text-[#5C5346]">
            Thank you, <strong>{fullName || "Valued Customer"}</strong>.{" "}
            {fulfillment === "pickup"
              ? `Your pieces are being prepared for pickup at ${STORE_INFO.address}.`
              : "Our Belghoria team will call you shortly to confirm dispatch."}
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8E1B24] px-7 py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
          >
            Continue Exploring Parampara
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="border-b border-[#DFD3BE] pb-5 text-center">
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
          <p className="font-bangla text-sm font-bold text-[#8E1B24] sm:text-base">
            সহজ চেকআউট • Belghoria Pickup or Home Delivery
          </p>
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
        </div>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
          Checkout
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-10 text-center">
          <p className="text-sm text-[#5C5346]">Your shopping bag is currently empty.</p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-full bg-[#8E1B24] px-6 py-2.5 text-xs font-semibold text-[#FAF5EC]"
          >
            Return to Shop
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Fulfillment Toggle */}
            <div className="rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-5">
              <h2 className="font-display text-lg font-semibold text-[#1C1A17]">
                1. Delivery Method
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setFulfillment("delivery")}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                    fulfillment === "delivery"
                      ? "border-[#8E1B24] bg-[#F0E6D2]/60"
                      : "border-[#DFD3BE] bg-[#FAF5EC]"
                  )}
                >
                  <Truck className="mt-0.5 h-5 w-5 text-[#8E1B24]" />
                  <div>
                    <span className="block text-sm font-semibold text-[#1C1A17]">
                      Home Delivery
                    </span>
                    <span className="text-xs text-[#5C5346]">
                      Kolkata &amp; Pan-India Courier
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("pickup")}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                    fulfillment === "pickup"
                      ? "border-[#8E1B24] bg-[#F0E6D2]/60"
                      : "border-[#DFD3BE] bg-[#FAF5EC]"
                  )}
                >
                  <MapPin className="mt-0.5 h-5 w-5 text-[#8E1B24]" />
                  <div>
                    <span className="block text-sm font-semibold text-[#1C1A17]">
                      Belghoria Showroom Pickup
                    </span>
                    <span className="text-xs text-[#5C5346]">
                      64/1A Feeder Road (Same-day ready)
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Contact & Address */}
            <div className="rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-5">
              <h2 className="font-display text-lg font-semibold text-[#1C1A17]">
                2. Customer Details
              </h2>
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Sohini Sen"
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98300 XXXXX"
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                </div>

                {fulfillment === "delivery" && (
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1A17]">
                      Full Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House/Flat No, Street, Area, PIN Code"
                      className="mt-1.5 w-full rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] px-3.5 py-2.5 text-sm focus:border-[#8E1B24] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="saree-paar rounded-xl bg-[#FDFBF7] p-6">
              <h2 className="font-display text-xl font-semibold text-[#1C1A17]">
                Order Summary ({items.length})
              </h2>
              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto border-b border-[#DFD3BE] pb-4">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                    className="flex justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#1C1A17]">
                        {item.product.title} × {item.quantity}
                      </p>
                      <p className="font-bangla text-[11px] text-[#5C5346]">
                        {item.product.titleBn}
                      </p>
                    </div>
                    <span className="shrink-0 font-semibold text-[#1C1A17] tabular-nums">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between text-base font-bold text-[#1C1A17]">
                <span>Total Payable</span>
                <span className="font-display text-xl tabular-nums">{formatINR(subtotal)}</span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#8E1B24] py-3.5 text-sm font-semibold text-[#FAF5EC] shadow-sm transition-colors hover:bg-[#A9202B]"
              >
                Place Order (Pay on Delivery / Store)
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
