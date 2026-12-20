"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/parampara/ProductCard";
import { PRODUCTS, type Department, type Occasion } from "@/lib/data";
import { cn } from "@/lib/utils";

const DEPARTMENTS: { id: "all" | Department; label: string; bn: string }[] = [
  { id: "all", label: "All Departments", bn: "সমগ্র ভুবন" },
  { id: "sarees", label: "Sarees", bn: "শাড়ি" },
  { id: "readymade", label: "Readymade", bn: "রেডিমেড" },
  { id: "winter", label: "Winter Wear", bn: "শীত পোশাক" },
  { id: "home", label: "Home & Bedding", bn: "ঘর ও বেডিং" },
];

const OCCASIONS: { id: "all" | Occasion; label: string }[] = [
  { id: "all", label: "All Occasions" },
  { id: "bridal", label: "Bridal & Wedding" },
  { id: "festive", label: "Puja & Festive" },
  { id: "daily", label: "Daily & Casual" },
  { id: "winter", label: "Winter Warmth" },
  { id: "home", label: "Home & Living" },
];

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialDept = (searchParams.get("department") as Department | null) ?? "all";
  const initialCategory = searchParams.get("category") ?? "all";
  const initialOccasion = (searchParams.get("occasion") as Occasion | null) ?? "all";

  const [department, setDepartment] = useState<"all" | Department>(initialDept);
  const [category, setCategory] = useState<string>(initialCategory);
  const [occasion, setOccasion] = useState<"all" | Occasion>(initialOccasion);
  const [certifiedOnly, setCertifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setDepartment((searchParams.get("department") as Department | null) ?? "all");
    setCategory(searchParams.get("category") ?? "all");
    setOccasion((searchParams.get("occasion") as Occasion | null) ?? "all");
  }, [searchParams]);

  const categoriesForDept = useMemo(() => {
    const base =
      department === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.department === department);
    return ["all", ...Array.from(new Set(base.map((p) => p.category)))];
  }, [department]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (department !== "all") {
      list = list.filter((p) => p.department === department);
    }
    if (category !== "all") {
      list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (occasion !== "all") {
      list = list.filter((p) => p.occasion === occasion);
    }
    if (certifiedOnly) {
      list = list.filter((p) => p.badge === "Silk Mark" || p.badge === "Woolmark");
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [department, category, occasion, certifiedOnly, sortBy]);

  const clearAll = () => {
    setDepartment("all");
    setCategory("all");
    setOccasion("all");
    setCertifiedOnly(false);
    router.push("/shop");
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-bold tracking-wider text-[#5C5346] uppercase">
          Department
        </h3>
        <div className="mt-2.5 space-y-1">
          {DEPARTMENTS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                setDepartment(d.id);
                setCategory("all");
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors",
                department === d.id
                  ? "bg-[#8E1B24] text-[#FAF5EC]"
                  : "text-[#1C1A17] hover:bg-[#F0E6D2]"
              )}
            >
              <span>{d.label}</span>
              <span
                className={cn(
                  "font-bangla text-[11px]",
                  department === d.id ? "text-[#F5E9CC]" : "text-[#8E1B24]"
                )}
              >
                {d.bn}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="kantha-stitch text-[#DFD3BE]" />

      <div>
        <h3 className="text-xs font-bold tracking-wider text-[#5C5346] uppercase">
          Weave &amp; Category
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {categoriesForDept.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                category.toLowerCase() === cat.toLowerCase()
                  ? "border-[#8E1B24] bg-[#8E1B24] text-[#FAF5EC]"
                  : "border-[#DFD3BE] bg-[#FAF5EC] text-[#5C5346] hover:border-[#8E1B24]"
              )}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="kantha-stitch text-[#DFD3BE]" />

      <div>
        <h3 className="text-xs font-bold tracking-wider text-[#5C5346] uppercase">
          Occasion
        </h3>
        <div className="mt-2.5 space-y-1">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              onClick={() => setOccasion(occ.id)}
              className={cn(
                "block w-full rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors",
                occasion === occ.id
                  ? "bg-[#F0E6D2] font-semibold text-[#8E1B24]"
                  : "text-[#5C5346] hover:bg-[#F0E6D2]/60"
              )}
            >
              {occ.label}
            </button>
          ))}
        </div>
      </div>

      <div className="kantha-stitch text-[#DFD3BE]" />

      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#DFD3BE] bg-[#FAF5EC] p-3">
        <div>
          <span className="block text-xs font-semibold text-[#1C1A17]">
            Silk Mark / Woolmark Only
          </span>
          <span className="font-bangla text-[11px] text-[#8E1B24]">
            ১০০ ভাগ খাঁটি সার্টিফায়েড
          </span>
        </div>
        <input
          type="checkbox"
          checked={certifiedOnly}
          onChange={(e) => setCertifiedOnly(e.target.checked)}
          className="h-4 w-4 accent-[#8E1B24]"
        />
      </label>

      <button
        type="button"
        onClick={clearAll}
        className="w-full rounded-lg border border-[#DFD3BE] py-2 text-xs font-semibold text-[#5C5346] hover:bg-[#F0E6D2] hover:text-[#1C1A17]"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
      {/* Centered Editorial Page Banner */}
      <div className="mb-6 border-b border-[#DFD3BE] pb-5 text-center">
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
          <p className="font-bangla text-sm font-bold text-[#8E1B24] sm:text-base">
            পরম্পরার সম্ভার • Belghoria Departmental Store
          </p>
          <span aria-hidden="true" className="h-px w-7 bg-[#D49B35] sm:w-10" />
        </div>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
          {DEPARTMENTS.find((d) => d.id === department)?.label ?? "All Collections"}
        </h1>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#DFD3BE] bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#1C1A17] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#8E1B24]" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort products"
            className="rounded-full border border-[#DFD3BE] bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#1C1A17] focus:border-[#8E1B24] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1C1A17]">
              <Filter className="h-4 w-4 text-[#8E1B24]" />
              <span>Filter Catalog</span>
            </div>
            <FilterContent />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <p className="mb-4 text-xs font-medium text-[#5C5346]">
            Showing <strong className="text-[#1C1A17]">{filteredProducts.length}</strong> curated pieces
          </p>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-[#DFD3BE] bg-[#FDFBF7] p-12 text-center">
              <p className="font-display text-xl font-semibold text-[#1C1A17]">
                No pieces match these exact filters
              </p>
              <p className="mt-2 text-xs text-[#5C5346]">
                Try clearing a filter or exploring another department.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 rounded-full bg-[#8E1B24] px-6 py-2.5 text-xs font-semibold text-[#FAF5EC]"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 3} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#1C1A17]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-x-0 bottom-0 z-10 max-h-[82vh] overflow-y-auto rounded-t-2xl border-t border-[#DFD3BE] bg-[#FDFBF7] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#1C1A17]">
                  Filter Parampara Catalog
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-md border border-[#DFD3BE] p-1.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterContent />
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="mt-5 w-full rounded-full bg-[#8E1B24] py-3 text-xs font-semibold text-[#FAF5EC]"
              >
                Apply Filters ({filteredProducts.length})
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
