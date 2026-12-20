"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/parampara/ProductCard";
import { VideoDrapingModal } from "@/components/parampara/VideoDrapingModal";
import { PRODUCTS, STORE_INFO, formatINR, type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [openSection, setOpenSection] = useState<string>("fabric");

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.department === product.department
  ).slice(0, 4);

  const whatsappUrl = `${STORE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Namaskar Parampara! I am interested in "${product.title}" (${formatINR(product.price)}). Is it available at the Belghoria showroom?`
  )}`;

  const accordions = [
    {
      id: "fabric",
      title: "Fabric, Weave & Craftsmanship",
      body: `${product.fabric}. ${product.description}`,
    },
    ...(product.dimensions || product.blousePiece
      ? [
          {
            id: "dimensions",
            title: "Dimensions & Blouse Piece",
            body: [product.dimensions, product.blousePiece].filter(Boolean).join(" • "),
          },
        ]
      : []),
    {
      id: "care",
      title: "Care & Preservation",
      body: product.care ?? "Store in a cool, dry place wrapped in soft cotton cloth.",
    },
    {
      id: "guarantee",
      title: "30-Year Parampara Purity Guarantee",
      body: "Backed by Variety Textile Agency (Belghoria) with 30 years of customer trust. Silk Mark & Woolmark certified where marked.",
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#5C5346]">
        <Link href="/" className="hover:text-[#8E1B24]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/shop?department=${product.department}`} className="capitalize hover:text-[#8E1B24]">
          {product.department}
        </Link>
        <span>/</span>
        <span className="truncate font-semibold text-[#1C1A17]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <div className="saree-paar relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F0E6D2]">
              <Image
                src={activeImage}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 rounded-full bg-[#8E1B24] px-3 py-1 text-xs font-semibold text-[#FAF5EC]">
                  {product.badge}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {images.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={cn(
                      "relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                      activeImage === img
                        ? "border-[#8E1B24]"
                        : "border-[#DFD3BE] opacity-75 hover:opacity-100"
                    )}
                  >
                    <Image src={img} alt={product.title} fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-wider text-[#8E1B24] uppercase">
            {product.category} • {product.categoryBn}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
            {product.title}
          </h1>
          <p className="font-bangla-serif mt-1.5 text-xl text-[#8E1B24]">
            {product.titleBn}
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-2xl font-bold text-[#1C1A17] tabular-nums sm:text-3xl">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-base text-[#5C5346] line-through tabular-nums">
                {formatINR(product.originalPrice)}
              </span>
            )}
            <span className="text-xs text-[#2E6B40] font-semibold">
              Inclusive of all taxes
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#5C5346]">
            {product.description}
          </p>
          <p className="font-bangla mt-2 text-sm text-[#1C1A17]">
            {product.descriptionBn}
          </p>

          {/* Variants */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wider text-[#5C5346] uppercase">
                Colorway: <span className="text-[#1C1A17]">{selectedColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                      selectedColor === c
                        ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                        : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] hover:border-[#8E1B24]"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-bold tracking-wider text-[#5C5346] uppercase">
                Size: <span className="text-[#1C1A17]">{selectedSize}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={cn(
                      "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                      selectedSize === s
                        ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                        : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] hover:border-[#8E1B24]"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                addToCart(product, { color: selectedColor, size: selectedSize })
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3.5 text-sm font-semibold text-[#FAF5EC] shadow-sm transition-colors hover:bg-[#A9202B]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition-colors",
                saved
                  ? "border-[#8E1B24] bg-[#F0E6D2] text-[#8E1B24]"
                  : "border-[#DFD3BE] bg-[#FDFBF7] text-[#1C1A17] hover:border-[#8E1B24]"
              )}
            >
              <Heart className={cn("h-4 w-4", saved && "fill-current text-[#8E1B24]")} />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2E6B40]/40 bg-[#FDFBF7] px-6 py-3 text-xs font-semibold text-[#2E6B40] transition-colors hover:bg-[#2E6B40] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Inquire on WhatsApp
          </a>

          <div className="mt-2.5">
            <VideoDrapingModal productTitle={product.title} />
          </div>

          {/* Showroom Availability */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DFD3BE] bg-[#F0E6D2]/60 p-4 text-xs">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" />
            <div>
              <p className="font-semibold text-[#1C1A17]">
                Available at Belghoria Flagship Showroom &amp; Online
              </p>
              <p className="mt-0.5 text-[#5C5346]">
                {STORE_INFO.address} • Same-day showroom pickup available.
              </p>
            </div>
          </div>

          {/* Accordions */}
          <div className="mt-6 divide-y divide-[#DFD3BE] border-y border-[#DFD3BE]">
            {accordions.map((acc) => {
              const isOpen = openSection === acc.id;
              return (
                <div key={acc.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? "" : acc.id)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#1C1A17]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#8E1B24] transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5346]">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-2.5 text-xs text-[#5C5346]">
            {product.badge === "Silk Mark" ? (
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded border border-[#DFD3BE] bg-white">
                <Image
                  src="/images/silk-mark-badge.jpg"
                  alt="Silk Mark 100% Pure"
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                />
              </span>
            ) : (
              <ShieldCheck className="h-4 w-4 text-[#8E1B24]" />
            )}
            <span>30 Years of Variety Textile Agency Authenticity</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#DFD3BE] pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
            You May Also Like
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
