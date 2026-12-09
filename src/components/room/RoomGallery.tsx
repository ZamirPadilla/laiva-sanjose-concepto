"use client";
import { asset } from "@/lib/asset";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { getRoom } from "@/lib/data";
import Icon from "../Icon";
import s from "./RoomGallery.module.css";

const HOUSE = [
  { src: asset("/media/arch/patio-olive.avif"), alt: "The central patio" },
  { src: asset("/media/roof/pool-sun.avif"), alt: "The rooftop pool" },
  { src: asset("/media/arch/circle-vertical.avif"), alt: "Stairs and a circular opening in rose plaster" },
  { src: asset("/media/roof/bar-night.avif"), alt: "Laiva Roof at night" },
];

export default function RoomGallery({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  const items = [
    ...room.images.map((src, i) => ({ src, alt: `${room.name} ${room.kind}, view ${i + 1}`, house: false })),
    ...HOUSE.slice(0, Math.max(2, 5 - room.images.length)).map((h) => ({ ...h, house: true })),
  ];
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const isOpen = open !== null;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length]);

  // modal behaviour: focus moves into the viewer, Tab cycles inside it, and focus returns to the thumbnail
  useEffect(() => {
    if (!isOpen) return;
    opener.current = document.activeElement as HTMLElement | null;
    getLenis()?.stop();
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("[data-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialog) {
        const f = [...dialog.querySelectorAll<HTMLElement>("button")];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      opener.current?.focus({ preventScroll: true });
    };
  }, [isOpen, close, step]);

  return (
    <section className={`${s.gallery} theme-paper`} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className={s.head}>
          <p className="t-hand hand-label" data-reveal="fade">
            Inside the {room.name}
          </p>
          <h2 id="gallery-title" className="t-h2" data-reveal="lines">
            A closer look
          </h2>
        </div>
        <ul className={`${s.grid} ${s["n" + Math.min(items.length, 6)] || ""}`}>
          {items.map((it, i) => (
            <li key={it.src + i} className={s.item}>
              <button type="button" className={`${s.thumb} media`} onClick={() => setOpen(i)} data-focus-inset data-reveal="img" data-delay={String((i % 3) * 0.08)}>
                <img src={it.src} alt={it.alt} loading="lazy" />
              </button>
              {it.house && <span className={`t-hand ${s.houseTag}`}>around the house</span>}
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <div ref={dialogRef} className={s.lightbox} role="dialog" aria-modal="true" aria-label="Image viewer" onClick={close}>
          <img key={open} src={items[open].src} alt={items[open].alt} className={s.lbImg} onClick={(e) => e.stopPropagation()} />
          <div className={s.lbBar} onClick={(e) => e.stopPropagation()}>
            <span className={s.lbCaption}>{items[open].alt}</span>
            <div className={s.lbNav}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">
                <Icon name="arrow" size={20} className={s.flip} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image">
                <Icon name="arrow" size={20} />
              </button>
              <button type="button" onClick={close} aria-label="Close viewer" data-close>
                <Icon name="close" size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
