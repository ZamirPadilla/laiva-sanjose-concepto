"use client";
import { useRef, useState } from "react";
import { EXPERIENCES, HOTEL, MORE_EXPERIENCES } from "@/lib/data";
import Icon from "../Icon";
import s from "./Experiences.module.css";

/** Expanding panel carousel: one wide, clean frame; the rest wait as blurred strips. */
export default function Experiences() {
  const [open, setOpen] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const n = EXPERIENCES.length;
  // the strip button disappears once its panel opens, so hand focus to the opened panel
  const openPanel = (i: number) => {
    setOpen(i);
    requestAnimationFrame(() => panels.current[i]?.focus({ preventScroll: true }));
  };
  const step = (d: number) => setOpen((o) => (o + d + n) % n);

  return (
    <section id="experiences" className={`${s.experiences} theme-petroleo`} aria-labelledby="exp-title">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className="t-hand hand-label" data-reveal="fade">
              Enter as a wanderer
            </p>
            <h2 id="exp-title" className="t-h1" data-reveal="lines">
              …exit as an adventurer
            </h2>
          </div>
          <div className={s.headSide}>
            <p className={`t-lead ${s.lead}`} data-reveal="lines" data-delay="0.1">
              Between the Sea of Cortez and the Sierra de la Laguna, San José del Cabo is a doorway to the wild. Our
              concierge arranges every outing.
            </p>
            <div className={s.controls} data-reveal="fade" data-delay="0.2">
              <button type="button" className={s.arrow} onClick={() => step(-1)} aria-label="Previous experience">
                <Icon name="arrow" size={20} className={s.flip} />
              </button>
              <button type="button" className={s.arrow} onClick={() => step(1)} aria-label="Next experience">
                <Icon name="arrow" size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className={s.carousel} role="region" aria-roledescription="carousel" aria-label="Experiences" data-reveal="up">
          {EXPERIENCES.map((e, i) => {
            const on = i === open;
            return (
              <article
                key={e.key}
                ref={(el) => {
                  panels.current[i] = el;
                }}
                tabIndex={-1}
                data-focus-inset
                className={`${s.panel} ${on ? s.on : ""}`}
                aria-roledescription="slide"
                aria-label={`${e.title}, ${i + 1} of ${n}`}
              >
                <img src={e.image} alt="" loading="lazy" className={s.img} />
                {!on && (
                  <button type="button" className={s.hit} onClick={() => openPanel(i)} aria-label={`Show ${e.title}`} />
                )}
                <div className={s.content}>
                  <div className={s.top}>
                    <h3 className={s.title}>{e.title}</h3>
                    <a
                      href={HOTEL.concierge.wa}
                      target="_blank"
                      rel="noreferrer"
                      className={s.more}
                    >
                      Reserve the experience <span aria-hidden="true">✦</span>
                    </a>
                  </div>
                  <div className={s.bottom}>
                    <p className={`t-label ${s.tag}`}>{e.tag}</p>
                    <p className={s.desc}>{e.text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {`Showing ${EXPERIENCES[open].title}`}
        </p>

        <div className={s.extra} data-reveal="up">
          <p className="t-label muted">Also on the menu</p>
          <ul>
            {MORE_EXPERIENCES.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <a href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" className="link">
            Plan with our concierge <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
