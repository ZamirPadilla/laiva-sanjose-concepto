"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, onReady } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { BOOK_URL, HOTEL, NAV } from "@/lib/data";
import Logo from "./Logo";
import Icon from "./Icon";
import s from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const wasInert = useRef<Map<HTMLElement, boolean> | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [menuSeen, setMenuSeen] = useState(false);
  const pathname = usePathname();

  // scroll state: solid after hero edge, hide on scroll down, reveal on scroll up
  useEffect(() => {
    // a new page always opens with the header in view
    setHidden(false);
    let last = 0;
    // pages without a photographic hero (e.g. 404) start with the solid header
    const overHero = !!document.querySelector("[data-dark-hero]");
    const onScroll = () => {
      const y = window.scrollY;
      const threshold = window.innerHeight * 0.3;
      setSolid(!overHero || y > threshold);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > threshold);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // intro
  useEffect(() => {
    return onReady(() => {
      gsap.fromTo(
        barRef.current!.querySelectorAll("[data-h]"),
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, stagger: 0.07, ease: "expo.out", delay: 0.35 }
      );
    });
  }, []);

  // menu timeline
  useEffect(() => {
    const m = menuRef.current!;
    const t = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    t.set(m, { visibility: "visible" })
      .fromTo(m, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" })
      .fromTo(m.querySelectorAll("[data-m-link]"), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.05 }, 0.45)
      .fromTo(m.querySelectorAll("[data-m-fade]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.06 }, 0.6)
      .fromTo(m.querySelector("[data-m-media]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.35);
    tl.current = t;
    return () => {
      t.kill();
    };
  }, []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    // while the menu is open, the page behind it is out of the tab order
    const behind = [
      document.getElementById("main"),
      document.querySelector("footer"),
      ...document.querySelectorAll("[data-floating-book], [data-b-tab]"),
    ].filter(Boolean) as HTMLElement[];
    let raf = 0;
    if (open) {
      getLenis()?.stop();
      t.timeScale(1).play();
      // remember what was already inert (the hidden floating Book tab) so closing does not wake it up
      wasInert.current = new Map(behind.map((el) => [el, el.inert]));
      behind.forEach((el) => (el.inert = true));
      raf = requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true }));
    } else {
      getLenis()?.start();
      t.timeScale(1.6).reverse();
      wasInert.current?.forEach((was, el) => (el.inert = was));
      wasInert.current = null;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !open) return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const cls = [s.header, solid && s.solid, hidden && !open && s.hidden, open && s.isOpen].filter(Boolean).join(" ");

  return (
    <>
      <header className={cls}>
        <div ref={barRef} className={s.bar}>
          <div className={s.left}>
            <button
              ref={burgerRef}
              data-h
              className={s.burger}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => {
                setMenuSeen(true);
                setOpen((v) => !v);
              }}
            >
              <span className={s.burgerLines} aria-hidden="true">
                <i />
                <i />
              </span>
              <span className={s.burgerLabel}>{open ? "Close" : "Menu"}</span>
            </button>
            <nav className={s.quick} aria-label="Primary">
              {NAV.slice(0, 3).map((n) => (
                <Link data-h key={n.label} href={n.href} className={s.quickLink}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link data-h href="/" className={s.logo} aria-label="LAIVA San José, home">
            <Logo name="laiva" className={s.logoFull} />
            <Logo name="sjIcon" className={s.logoIcon} />
          </Link>

          <div className={s.right}>
            <a data-h href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" className={s.concierge} aria-label="Concierge on WhatsApp">
              <Icon name="whatsapp" size={18} />
              <span>Concierge</span>
            </a>
            <a data-h href={BOOK_URL} className={`btn btn--oct oct ${s.book}`}>
              Book your stay
            </a>
          </div>
        </div>
      </header>

      <div id="site-menu" ref={menuRef} className={`${s.menu} theme-noche`} aria-hidden={!open} inert={!open} data-lenis-prevent>
        <img className={`engraving engraving--light ${s.menuIll}`} src={asset("/media/ill/cardon.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className={s.menuGrid}>
          <nav className={s.menuNav} aria-label="Site">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.label} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                  <Link href={n.href} className={s.menuLink} onClick={() => setOpen(false)}>
                    <span data-m-link className={s.menuLinkInner}>
                      <span className={s.menuLabel}>{n.label}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <aside className={s.menuSide}>
            <div data-m-media className={s.menuMedia}>
              {/* images load the first time the menu is opened, not on every page view */}
              {menuSeen &&
                NAV.map((n, i) => <img key={n.label} src={n.image} alt="" className={i === hover ? s.on : undefined} />)}
              <span className={`t-hand ${s.menuMediaLabel}`}>{NAV[hover].label}</span>
            </div>
            <div className={s.menuInfo}>
              <div data-m-fade>
                <p className="t-label muted">Find us</p>
                <a href={HOTEL.maps} target="_blank" rel="noreferrer">
                  {HOTEL.address}
                </a>
              </div>
              <div data-m-fade>
                <p className="t-label muted">Concierge</p>
                <a href={`tel:${HOTEL.concierge.tel}`}>{HOTEL.concierge.label}</a>
              </div>
              <div data-m-fade>
                <p className="t-label muted">Reservations</p>
                <a href={`tel:${HOTEL.reservations.tel}`}>{HOTEL.reservations.label}</a>
              </div>
              <div data-m-fade>
                <p className="t-label muted">Write to us</p>
                <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
              </div>
            </div>
            <div data-m-fade className={s.menuCta}>
              <a href={BOOK_URL} className="btn btn--rosa btn--oct oct">
                Book your stay <Icon name="arrow" className="btn-arrow" />
              </a>
              <a href={HOTEL.instagram.url} target="_blank" rel="noreferrer" className="link">
                <Icon name="instagram" size={16} /> {HOTEL.instagram.handle}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
