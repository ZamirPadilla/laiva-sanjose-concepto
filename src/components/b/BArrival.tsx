"use client";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import Icon from "../Icon";
import { HOTEL } from "@/lib/data";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import s from "./BArrival.module.css";

const STATS = [
  { label: "From Los Cabos Airport", value: "About 20 min", note: "by car" },
  { label: "Plaza Mijares & the Mission", value: "Around the corner", note: "the heart of the old town" },
  { label: "The Art District", value: "Steps away", note: "studios and galleries" },
];

/**
 * WD "CPT to WFR": a giant route over a landscape that dissolves into the page, a centred title,
 * then a dark band where the route draws itself next to a card of distances.
 */
export default function BArrival() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = root.current!;
      const path = el.querySelector<SVGPathElement>(`.${s.path}`)!;
      const dot = el.querySelector<SVGCircleElement>(`.${s.dot}`)!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const place = (p: number) => {
        const pt = path.getPointAtLength(len * p);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
      };
      place(0);
      const state = { p: 0 };
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: () => {
          path.style.strokeDashoffset = String(len * (1 - state.p));
          place(state.p);
        },
        scrollTrigger: { trigger: `.${s.band}`, start: "top 65%", end: "bottom 75%", scrub: 0.6 },
      });

      gsap.fromTo(
        `.${s.giant}`,
        { yPercent: 30 },
        { yPercent: -30, ease: "none", scrollTrigger: { trigger: `.${s.top}`, start: "top bottom", end: "bottom top", scrub: true } }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} id="arrival" className={s.section} aria-labelledby="b-arrival">
      <div className={s.top} data-b-dark>
        <img className={s.landscape} src={asset("/media/roof/aerial-town.avif")} alt="" loading="lazy" decoding="async" />
        <p className={`b-giant ${s.giant}`} aria-hidden="true">
          SJD <span className={s.arrow}>→</span> Centro
        </p>
      </div>

      <header className={s.head}>
        <h2 id="b-arrival" className="b-title" data-reveal="lines">
          To the heart of the old town
        </h2>
        <p className={`b-body ${s.lead}`} data-reveal="lines">
          Land at Los Cabos International, and twenty minutes later you are on Calle Manuel Doblado, around the corner
          from Plaza Mijares and the Mission, steps from the galleries of the Art District.
        </p>
      </header>

      <div className={s.band} data-b-dark>
        <div className={s.card} data-reveal="up">
          {STATS.map((st) => (
            <div key={st.label} className={s.stat}>
              <p className="b-hand">{st.label}</p>
              <p className={s.value}>{st.value}</p>
              <p className={`b-small ${s.statNote}`}>{st.note}</p>
            </div>
          ))}
        </div>

        <div className={s.route} aria-hidden="true">
          <svg viewBox="0 0 420 720" className={s.svg}>
            <path className={s.ghost} d="M96 650 C 30 470, 400 430, 330 250 S 160 120, 236 70" />
            <path className={s.path} d="M96 650 C 30 470, 400 430, 330 250 S 160 120, 236 70" />
            <circle className={s.start} cx="96" cy="650" r="5" />
            <circle className={s.end} cx="236" cy="70" r="5" />
            <circle className={s.dot} cx="96" cy="650" r="8" />
          </svg>
          <p className={`${s.label} ${s.labelEnd}`}>
            <span className="b-hand">Arriving</span>
            <span className="b-kicker">LAIVA San José · Centro</span>
          </p>
          <p className={`${s.label} ${s.labelStart}`}>
            <span className="b-hand">Starting point</span>
            <span className="b-kicker">Los Cabos Airport · SJD</span>
          </p>
        </div>

        <figure className={s.photo} data-reveal="up" data-delay="0.15">
          <img src={asset("/media/exp/artwalk.avif")} alt="Galleries of the Art District, San José del Cabo" loading="lazy" decoding="async" />
          <figcaption className="b-small">
            The Art District, a short walk from the house.{" "}
            <a href={HOTEL.maps} target="_blank" rel="noopener noreferrer" className={s.dir}>
              Get directions <Icon name="arrow" size={13} />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
