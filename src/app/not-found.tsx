import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="saree-paar w-full rounded-2xl bg-[#FDFBF7] p-10">
        <p className="font-bangla text-sm font-semibold text-[#8E1B24]">
          পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1A17]">
          404 — Page Not Found
        </h1>
        <p className="mt-3 text-sm text-[#5C5346]">
          Let us guide you back to Parampara&rsquo;s sarees, Bandhan Benarasi bridal studio, and departmental collections.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8E1B24] px-6 py-3 text-xs font-semibold text-[#FAF5EC] hover:bg-[#A9202B]"
        >
          Return to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
