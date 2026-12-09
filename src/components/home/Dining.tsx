"use client";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { HOTEL, VENUES } from "@/lib/data";
import Icon from "../Icon";
import s from "./Dining.module.css";

type Venue = (typeof VENUES)[number];

function Details({ v }: { v: Venue }) {
  return (
    <>
      <img src={v.logo} alt={`${v.name} logo`} className={`${s.logo} ${v.key === "cafe" || v.key === "roof" ? s.logoSmall : ""}`} loading="lazy" />
      <p className={`t-hand ${s.tagline}`} lang={v.taglineLang}>
        {v.tagline}
      </p>
      <p className={`t-body ${s.text}`}>{v.text}</p>
      <dl className={s.hours}>
        {v.hours.map(([d, h]) => (
          <div key={d}>
            <dt>{d}</dt>
            <dd>{h}</dd>
          </div>
        ))}
      </dl>
      <a href={HOTEL.reservations.wa} target="_blank" rel="noreferrer" className="btn btn--crema btn--sm btn--oct oct">
        Reserve a table <Icon name="arrow" className="btn-arrow" />
      </a>
    </>
  );
}

export default function Dining() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const stage = root.current!.querySelector<HTMLElement>(`.${s.stage}`)!;
        const n = VENUES.length;
        st.current = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: () => `+=${innerHeight * 0.75 * n}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999))),
        });
        return () => {
          st.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  // clicking a name scrolls to the middle of that venue's slice of the pin
  const go = (i: number) => {
    const t = st.current;
    if (!t) return setActive(i);
    scrollToTarget(t.start + ((i + 0.5) / VENUES.length) * (t.end - t.start));
  };

  return (
    <section ref={root} id="dining" className={`${s.dining} theme-noche`} aria-labelledby="dining-title">
      <div className={`wrap ${s.head}`}>
        <div>
          <p className="t-hand hand-label" data-reveal="fade">
            Senses on, flavours unlocked
          </p>
          <h2 id="dining-title" className="t-h1" data-reveal="lines">
            Four tables, one house
          </h2>
        </div>
        <p className={`t-lead ${s.lead}`} data-reveal="lines" data-delay="0.1">
          Each venue is a journey through taste, from original brews at Laiva Café to sundown cocktails at Laiva Roof,
          signature Baja cuisine at Mestizal and author-driven mixology at Ceniza.
        </p>
      </div>

      {/* desktop: pinned index, the active venue drives the photograph */}
      <div className={s.stage}>
        <div className={`wrap ${s.grid}`}>
          <div className={s.index}>
            <ul className={s.names}>
              {VENUES.map((v, i) => (
                <li key={v.key}>
                  <button type="button" className={`${s.name} ${i === active ? s.on : ""}`} onClick={() => go(i)} aria-pressed={i === active}>
                    <span className={s.nameText}>{v.name}</span>
                    <span className={`t-label ${s.type}`}>{v.type}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className={s.details}>
              {VENUES.map((v, i) => (
                <div key={v.key} className={`${s.detail} ${i === active ? s.on : ""}`} inert={i !== active}>
                  <Details v={v} />
                </div>
              ))}
            </div>
          </div>
          <div className={s.visual}>
            {VENUES.map((v, i) => (
              <figure key={v.key} className={`${s.slide} ${i <= active ? s.shown : ""} ${i === active ? s.on : ""}`} style={{ zIndex: i + 1 }}>
                <img src={v.images[0]} alt={`${v.name}, ${v.type.toLowerCase()} at Laiva`} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* mobile: one block per venue */}
      <div className={`wrap ${s.mobile}`}>
        {VENUES.map((v) => (
          <article key={v.key} className={s.mVenue} aria-labelledby={`m-venue-${v.key}`}>
            <figure className={`${s.mPhoto} media`}>
              <img src={v.images[0]} alt="" loading="lazy" />
            </figure>
            <p className="t-label muted">{v.type}</p>
            <h3 id={`m-venue-${v.key}`} className="t-h2">
              {v.name}
            </h3>
            <Details v={v} />
          </article>
        ))}
      </div>
    </section>
  );
}

