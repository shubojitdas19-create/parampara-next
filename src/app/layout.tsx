import type { Metadata } from "next";
import { Fraunces, Work_Sans, Tiro_Bangla, Hind_Siliguri } from "next/font/google";
import { Toaster } from "sonner";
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
      className={`${fraunces.variable} ${workSans.variable} ${tiroBangla.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="paper-weave min-h-full flex flex-col font-sans bg-background text-foreground">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
