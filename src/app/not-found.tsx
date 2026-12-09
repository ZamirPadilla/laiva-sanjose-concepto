import { asset } from "@/lib/asset";
import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import s from "@/components/misc/NotFound.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main" tabIndex={-1} className={`${s.page} theme-crema`}>
      <img className={`engraving ${s.ill}`} src={asset("/media/ill/cardon.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className={s.inner}>
        <p className="t-hand hand-label">Lost in the old town?</p>
        <h1 className="t-h1">This corner of the house doesn’t exist.</h1>
        <p className={`t-lead ${s.lead}`}>
          The page you were looking for has moved or never was. The patio, the rooms and the rooftop are all still here.
        </p>
        <div className={s.ctas}>
          <Link href="/" className="btn btn--oct oct">
            Back to the house <Icon name="arrow" className="btn-arrow" />
          </Link>
          <Link href="/#rooms" className="link">
            See the rooms <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </main>
    <Footer />
    </>
  );
}
