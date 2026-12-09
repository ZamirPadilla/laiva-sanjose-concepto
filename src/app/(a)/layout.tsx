import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingBook from "@/components/FloatingBook";

// Option A: the brand-led direction (rosa/vino colour blocks, Magneta display, hand labels)
export default function OptionALayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <FloatingBook />
    </>
  );
}
