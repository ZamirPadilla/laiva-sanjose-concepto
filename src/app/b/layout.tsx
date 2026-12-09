import type { Metadata } from "next";
import "./b.css";
import BHeader from "@/components/b/BHeader";
import BFooter from "@/components/b/BFooter";
import BBooking from "@/components/b/BBooking";

// Option B: the White Desert direction. Same content and photography as option A.
// Kept out of search results: it is a design alternative, not a second site.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function OptionBLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="vb">
      <BHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <BFooter />
      <BBooking />
    </div>
  );
}
