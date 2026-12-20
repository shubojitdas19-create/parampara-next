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
import { WhatsAppChatbot } from "@/components/parampara/WhatsAppChatbot";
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
  metadataBase: new URL("https://parampara-next-five.vercel.app"),
  title: {
    default: "পরম্পরা (Parampara) — সাজ ও সজ্জার ঐতিহ্যে গড়া | Belghoria, Kolkata",
    template: "%s | পরম্পরা (Parampara)",
  },
  description:
    "30 years of trust at 64/1A Feeder Road, Belghoria, Kolkata. Silk Mark pure sarees, Bandhan Benarasi bridal studio, branded readymade garments, Woolmark winter wear, and home furnishings.",
  keywords: [
    "Parampara",
    "পরম্পরা",
    "Bandhan Benarasi",
    "Belghoria saree store",
    "Kolkata saree showroom",
    "Silk Mark sarees",
    "Dhakai Jamdani",
    "Kanchipuram",
    "Woolmark winter wear",
    "Variety Textile Agency",
  ],
  authors: [{ name: "Parampara (Variety Textile Agency)" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Parampara (পরম্পরা) — Belghoria",
    title: "পরম্পরা (Parampara) — Clothing with the Tradition • Belghoria, Kolkata",
    description:
      "30 years of trust • Silk Mark 100% Pure Sarees, Bandhan Benarasi Bridal Studio, Readymade, Woolmark Winter Wear & Home Bedding. 64/1A Feeder Road, Belghoria (033 2544 0942).",
    images: [
      {
        url: "/images/og-visiting-card.jpg",
        width: 1200,
        height: 630,
        alt: "Parampara (পরম্পরা) — Belghoria Flagship Store Visiting Card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "পরম্পরা (Parampara) — সাজ ও সজ্জার ঐতিহ্যে গড়া",
    description:
      "30 years of trust in Belghoria, Kolkata. Silk Mark sarees, Bandhan Benarasi, readymade & home furnishings.",
    images: ["/images/og-visiting-card.jpg"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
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
            <WhatsAppChatbot />
            <MobileBottomNav />
            <Toaster position="bottom-right" richColors />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
