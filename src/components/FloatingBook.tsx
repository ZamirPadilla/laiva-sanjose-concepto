"use client";
import { useEffect, useState } from "react";
import { BOOK_URL, HOTEL } from "@/lib/data";
import Icon from "./Icon";
import s from "./FloatingBook.module.css";

/** Desktop: vertical side tab (White Desert). Mobile: sticky bottom bar. Appears after the hero. */
export default function FloatingBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const nearEnd = y + vh > document.documentElement.scrollHeight - vh * 0.9;
      setShow(y > vh * 1.6 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href={BOOK_URL} className={`${s.tab} ${show ? s.show : ""}`} inert={!show} data-floating-book data-focus-inset>
        <span>Book your stay</span>
        <Icon name="sun" size={16} className={s.tabIcon} />
      </a>
      <div className={`${s.mobile} ${show ? s.show : ""}`} inert={!show} data-floating-book>
        <a href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" className={s.wa} aria-label="WhatsApp concierge">
          <Icon name="whatsapp" size={20} />
        </a>
        <a href={BOOK_URL} className={`btn btn--oct oct ${s.mBook}`}>
          Book your stay <Icon name="arrow" className="btn-arrow" />
        </a>
      </div>
    </>
  );
}
