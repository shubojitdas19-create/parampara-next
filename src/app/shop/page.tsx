import React, { Suspense } from "react";
import { ShopClient } from "./ShopClient";

export const metadata = {
  title: "Shop All Departments | Parampara (পরম্পরা)",
  description:
    "Explore Silk Mark sarees, Bandhan Benarasi, readymade garments, Woolmark winter wear, and home furnishings.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 text-center text-sm text-[#5C5346]">
          Loading Parampara catalog...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
