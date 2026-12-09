"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./CompareSwitch.module.css";

/** Review aid for the prototype: jump between design options on the equivalent page. */
export default function CompareSwitch() {
  const raw = usePathname() || "/";
  const path = raw.endsWith("/") ? raw : `${raw}/`;
  const isB = path === "/b/" || path.startsWith("/b/");
  const aPath = isB ? path.slice(2) || "/" : path;
  const bPath = isB ? path : `/b${path}`;

  // tucks away while reading downward so it never sits on top of copy; any upward scroll brings it back
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    setTucked(false);
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setTucked(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [raw]);

  return (
    // data-b-tab: option B's drawers and film make it inert while they are open, like the booking tab
    <nav
      className={`${s.switch} ${tucked ? s.tucked : ""}`}
      aria-label="Design options"
      data-b-tab=""
      onFocus={() => setTucked(false)}
    >
      <span className={s.label} aria-hidden="true">
        Option
      </span>
      <Link href={aPath} className={s.opt} aria-current={!isB ? "page" : undefined} aria-label="Option A">
        A
      </Link>
      <Link href={bPath} className={s.opt} aria-current={isB ? "page" : undefined} aria-label="Option B">
        B
      </Link>
    </nav>
  );
}
