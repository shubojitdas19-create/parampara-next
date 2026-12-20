import { Hero } from "@/components/parampara/Hero";
import { CategoryChips } from "@/components/parampara/CategoryChips";
import { WeavesMarquee } from "@/components/parampara/WeavesMarquee";
import { BrandStory } from "@/components/parampara/BrandStory";
import { BandhanBenarasiSpotlight } from "@/components/parampara/BandhanBenarasiSpotlight";
import { DepartmentalShowcase } from "@/components/parampara/DepartmentalShowcase";
import { BestsellersSection } from "@/components/parampara/BestsellersSection";
import { BelghoriaShowroom } from "@/components/parampara/BelghoriaShowroom";
import { FestivalsStrip } from "@/components/parampara/FestivalsStrip";
import { WhyParampara } from "@/components/parampara/WhyParampara";
import { Testimonials } from "@/components/parampara/Testimonials";
import { ConsultationCta } from "@/components/parampara/ConsultationCta";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryChips />
      <WeavesMarquee />
      <BrandStory />
      <BandhanBenarasiSpotlight />
      <DepartmentalShowcase />
      <BestsellersSection />
      <WhyParampara />
      <BelghoriaShowroom />
      <Testimonials />
      <FestivalsStrip />
      <ConsultationCta />
    </>
  );
}
