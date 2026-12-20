import { Hero } from "@/components/parampara/Hero";
import { CategoryChips } from "@/components/parampara/CategoryChips";
import { WeavesMarquee } from "@/components/parampara/WeavesMarquee";
import { BandhanBenarasiSpotlight } from "@/components/parampara/BandhanBenarasiSpotlight";
import { DepartmentalShowcase } from "@/components/parampara/DepartmentalShowcase";
import { BestsellersSection } from "@/components/parampara/BestsellersSection";
import { BelghoriaShowroom } from "@/components/parampara/BelghoriaShowroom";
import { FestivalsStrip } from "@/components/parampara/FestivalsStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryChips />
      <WeavesMarquee />
      <BandhanBenarasiSpotlight />
      <DepartmentalShowcase />
      <BestsellersSection />
      <BelghoriaShowroom />
      <FestivalsStrip />
    </>
  );
}
