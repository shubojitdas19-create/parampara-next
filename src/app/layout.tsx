import type { Metadata } from "next";
import {
  Fraunces,
  Work_Sans,
  Tiro_Bangla,
  Hind_Siliguri,
  Noto_Serif_Bengali,
} from "next/font/google";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/CartContext";
import { MotionProvider, ZariScrollThread } from "@/components/motion/MotionPrimitives";
import { AnnouncementBar } from "@/components/parampara/AnnouncementBar";
import { Header } from "@/components/parampara/Header";
import { CartDrawer } from "@/components/parampara/CartDrawer";
import { MobileBottomNav } from "@/components/parampara/MobileBottomNav";
import { Footer } from "@/components/parampara/Footer";
import "./globals.css";

const fraunces = Fraunces({
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work",
  subsets: ["latin"],
});

const tiroBangla = Tiro_Bangla({
  weight: "400",
  variable: "--font-tiro",
  subsets: ["bengali"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  weight: ["500", "600", "700", "800"],
  variable: "--font-noto-bn",
  subsets: ["bengali"],
});

const hindSiliguri = Hind_Siliguri({
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  subsets: ["bengali"],
});

export const metadata: Metadata = {
  title: "পরম্পরা (Parampara) — সাজ ও সজ্জার ঐতিহ্যে গড়া | Belghoria, Kolkata",
  description:
    "30 years of heritage in Belghoria, Kolkata. Silk Mark certified sarees, Bandhan Benarasi bridal studio, readymade garments, Woolmark winter wear, and home furnishings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${tiroBangla.variable} ${hindSiliguri.variable} ${notoSerifBengali.variable} h-full antialiased`}
    >
      <body className="paper-weave min-h-full flex flex-col font-sans bg-background text-foreground">
        <MotionProvider>
          <CartProvider>
            <ZariScrollThread />
            <AnnouncementBar />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <MobileBottomNav />
            <Toaster position="bottom-right" richColors />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
