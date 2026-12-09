"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "../Logo";
import Icon from "../Icon";
import { EXPERIENCES, HOTEL, ROOMS, VENUES } from "@/lib/data";
import { getLenis } from "@/lib/lenis";
import { openBooking } from "./bus";
import s from "./BHeader.module.css";

type Item = { label: string; href: string; image: string };
type Tab = {
  key: string;
  label: string;
  groups: { title: string; items: Item[] }[];
  all?: Item;
};

const TABS: Tab[] = [
  {
    key: "stay",
    label: "Stay",
    groups: [
      {
        title: "Rooms & suites",
        items: ROOMS.map((r) => ({
          label: `${r.name} ${r.kind}`,
          href: `/b/rooms/${r.slug}/`,
          image: r.images[0],
        })),
      },
    ],
    all: {
      label: "View all rooms",
      href: "/b/#rooms",
      image: asset("/media/arch/patio-long.avif"),
    },
  },
  {
    key: "dine",
    label: "Dining",
    groups: [
      {
        title: "Restaurants & bars",
        items: VENUES.map((v) => ({
          label: v.name,
          href: `/b/#venue-${v.key}`,
          image: v.images[0],
        })),
      },
      {
        title: "The house",
        items: [
          {
            label: "Rooftop pool",
            href: "/b/#rooftop",
            image: asset("/media/roof/pool-sun.avif"),
          },
          {
            label: "Central patio",
            href: "/b/#house",
            image: asset("/media/arch/dsc-patio.avif"),
          },
        ],
      },
    ],
  },
  {
    key: "discover",
    label: "Discover",
    groups: [
      {
        title: "Experiences",
        items: EXPERIENCES.map((e) => ({
          label: e.title,
          href: `/b/#exp-${e.key}`,
          image: e.image,
        })),
      },
      {
        title: "San José del Cabo",
        items: [
          {
            label: "The old town",
            href: "/b/#arrival",
            image: asset("/media/roof/aerial-town.avif"),
          },
          {
            label: "Events & gatherings",
            href: "/b/#events",
            image: asset("/media/arch/patio-chairs.avif"),
          },
          {
            label: "The Tasman Collection",
            href: "/b/#collection",
            image: asset("/media/collection/santa-casa.avif"),
          },
        ],
      },
    ],
  },
];

export default function BHeader() {
  const pathname = usePathname();
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(TABS[0].key);
  const [preview, setPreview] = useState(TABS[0].groups[0].items[0].image);
  const [seen, setSeen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // boxes turn solid whenever the header is not over a photo section ([data-b-dark])
  useEffect(() => {
    const check = () => {
      let dark = false;
      document.querySelectorAll<HTMLElement>("[data-b-dark]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 40 && r.bottom >= 40) dark = true;
      });
      setLight(!dark);
    };
    check();
    const id = window.setInterval(check, 250); // pinned sections and attribute toggles do not always fire scroll
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  const show = (key: string, from: HTMLElement) => {
    if (open && tab === key) return close();
    opener.current = from;
    const t = TABS.find((x) => x.key === key)!;
    setTab(key);
    setPreview(t.groups[0].items[0].image);
    setSeen(true);
    setOpen(true);
  };

  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    const lenis = getLenis();
    // the header goes inert too: the menu is a modal dialog and Tab must not reach the boxes under the scrim
    const outside = document.querySelectorAll<HTMLElement>(
      "main, footer, header, [data-b-tab]",
    );
    if (!open) {
      lenis?.start();
      outside.forEach((el) => (el.inert = false));
      return;
    }
    lenis?.stop();
    outside.forEach((el) => (el.inert = true));
    const raf = requestAnimationFrame(() =>
      panel.current?.querySelector<HTMLElement>("[data-first]")?.focus(),
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      opener.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      // also on unmount (Back to option A with the menu open): the compare switch lives on in the root layout
      outside.forEach((el) => (el.inert = false));
    };
  }, [open]);

  // tabs follow the ARIA pattern: arrows move between them, only the selected one is in the tab order
  const pickTab = (key: string) => {
    const t = TABS.find((x) => x.key === key)!;
    setTab(key);
    setPreview(t.groups[0].items[0].image);
  };
  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((t) => t.key === tab);
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % TABS.length
        : e.key === "ArrowLeft"
          ? (i - 1 + TABS.length) % TABS.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? TABS.length - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    pickTab(TABS[next].key);
    document.getElementById(`b-tab-${TABS[next].key}`)?.focus();
  };

  const current = TABS.find((t) => t.key === tab)!;

  return (
    <>
      <header className={`${s.header} ${light ? s.light : ""}`}>
        <nav className={s.left} aria-label="Main">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={`${s.box} ${s.tabBox} ${open && tab === t.key ? s.boxOn : ""}`}
              aria-expanded={open && tab === t.key}
              aria-controls="b-menu"
              onClick={(e) => show(t.key, e.currentTarget)}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            className={`${s.box} ${s.menuBox}`}
            aria-expanded={open}
            aria-controls="b-menu"
            onClick={(e) => (open ? close() : show(tab, e.currentTarget))}
          >
            Menu
          </button>
        </nav>

        <Link href="/b/" className={s.logo} aria-label="LAIVA San José, home">
          <Logo name="laiva" />
        </Link>

        <div className={s.right}>
          <a
            className={`${s.box} ${s.concierge}`}
            href={HOTEL.concierge.wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            Concierge
          </a>
          <button
            type="button"
            className={`${s.box} ${s.book}`}
            onClick={openBooking}
            data-b-book-box
          >
            Book
          </button>
        </div>
      </header>

      <div
        id="b-menu"
        className={`${s.menu} ${open ? s.open : ""}`}
        inert={!open}
      >
        <div className={s.scrim} onClick={close} aria-hidden="true" />
        <div
          ref={panel}
          className={s.panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
        >
          <div className={s.tabs}>
            <div className={s.tablist} role="tablist" aria-label="Sections">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  id={`b-tab-${t.key}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.key}
                  aria-controls="b-tabpanel"
                  tabIndex={tab === t.key ? 0 : -1}
                  className={`${s.tab} ${tab === t.key ? s.tabOn : ""}`}
                  onClick={() => pickTab(t.key)}
                  onKeyDown={onTabKey}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={s.close}
              onClick={close}
              aria-label="Close menu"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div
            id="b-tabpanel"
            className={s.lists}
            role="tabpanel"
            aria-labelledby={`b-tab-${tab}`}
          >
            <Link href="/b/" className={s.home} data-first onClick={close}>
              Home
            </Link>
            {current.groups.map((g) => (
              <div key={g.title} className={s.group}>
                <p className={`b-hand ${s.groupTitle}`}>{g.title}</p>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.label}>
                      <Link
                        href={it.href}
                        onClick={close}
                        onPointerEnter={() => setPreview(it.image)}
                        onFocus={() => setPreview(it.image)}
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                  {current.all && g === current.groups[0] && (
                    <li>
                      <Link
                        href={current.all.href}
                        onClick={close}
                        className={s.all}
                        onPointerEnter={() => setPreview(current.all!.image)}
                      >
                        {current.all.label} <Icon name="arrow" size={15} />
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <button
            type="button"
            className={s.cta}
            onClick={() => {
              close();
              openBooking();
            }}
          >
            Book your stay
          </button>
        </div>

        <div className={s.preview} aria-hidden="true">
          {seen && <img key={preview} src={preview} alt="" decoding="async" />}
        </div>
      </div>
    </>
  );
}
