"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { EXPERIENCES, HOTEL, MORE_EXPERIENCES } from "@/lib/data";
import Icon from "../Icon";
import s from "./BExperiences.module.css";

/** WD "Our trips": edge-to-edge expanding panels, the open one clean, the rest blurred strips. */
export default function BExperiences() {
  const [open, setOpen] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const n = EXPERIENCES.length;
  const openPanel = (i: number) => {
    setOpen(i);
    requestAnimationFrame(() => panels.current[i]?.focus({ preventScroll: true }));
  };
  const step = (d: number) => setOpen((o) => (o + d + n) % n);

  // the menu links to each experience (#exp-<key>): open that panel, whether the link is followed on this
  // page or the page is reached through it
  useEffect(() => {
    const fromHash = (hash: string) => {
      const i = EXPERIENCES.findIndex((e) => `#exp-${e.key}` === hash);
      if (i >= 0) setOpen(i);
    };
    fromHash(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href*='#exp-']");
      if (a) fromHash(new URL(a.getAttribute("href")!, window.location.href).hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <section id="experiences" className={s.section} aria-labelledby="b-exp">
      <header className={s.head}>
        <h2 id="b-exp" className="b-title" data-reveal="lines">
          Beyond the house
        </h2>
        <img className={`b-sketch ${s.sketch}`} src={asset("/media/ill/cardon.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <p className={`b-body ${s.lead}`} data-reveal="lines">
          Between the Sea of Cortez and the Sierra de la Laguna, San José del Cabo is a doorway to the wild. Our
          concierge arranges every outing.
        </p>
      </header>

      <div className={s.controls}>
        <button type="button" className={s.arrow} onClick={() => step(-1)} aria-label="Previous experience">
          <Icon name="arrow" size={18} className={s.flip} />
        </button>
        <button type="button" className={s.arrow} onClick={() => step(1)} aria-label="Next experience">
          <Icon name="arrow" size={18} />
        </button>
      </div>

      <div className={s.carousel} role="region" aria-roledescription="carousel" aria-label="Experiences" data-reveal="fade">
        {EXPERIENCES.map((e, i) => {
          const on = i === open;
          return (
            <article
              key={e.key}
              id={`exp-${e.key}`}
              ref={(el) => {
                panels.current[i] = el;
              }}
              tabIndex={-1}
              data-focus-inset
              className={`${s.panel} ${on ? s.on : ""}`}
              aria-roledescription="slide"
              aria-label={`${e.title}, ${i + 1} of ${n}`}
            >
              <img src={e.image} alt="" loading="lazy" decoding="async" className={s.img} />
              {!on && <button type="button" className={s.hit} onClick={() => openPanel(i)} aria-label={`Show ${e.title}`} />}
              <div className={s.content}>
                <h3 className={s.title}>{e.title}</h3>
                <div className={s.bottom}>
                  <p className={`b-kicker ${s.meta}`}>
                    <span>{e.tag}</span>
                    <span className={s.sep} aria-hidden="true" />
                    <span>With our concierge</span>
                  </p>
                  <p className={s.desc}>{e.text}</p>
                  <a href={HOTEL.concierge.wa} target="_blank" rel="noopener noreferrer" className={`b-link ${s.more}`}>
                    Arrange it <Icon name="arrow" size={15} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${EXPERIENCES[open].title}`}
      </p>

      <p className={s.extra} data-reveal="fade">
        <span className="b-hand">Also on the menu</span>
        <span className={s.extraList}>{MORE_EXPERIENCES.join(", ")}</span>
      </p>
    </section>
  );
}
