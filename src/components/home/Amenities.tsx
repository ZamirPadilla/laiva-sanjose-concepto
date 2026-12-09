"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { AMENITIES } from "@/lib/data";
import Icon, { type IconName } from "../Icon";
import s from "./Amenities.module.css";

export default function Amenities() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      // cards are "dealt" from a stacked deck into the grid as the section scrolls in
      mm.add("(min-width: 901px)", () => {
        const grid = root.current!.querySelector<HTMLElement>(`.${s.grid}`)!;
        const cards = gsap.utils.toArray<HTMLElement>(`.${s.card}`, grid);
        const g = grid.getBoundingClientRect();
        const cx = g.left + g.width / 2;
        const cy = g.top + g.height / 2;
        const rot = [-9, 6, -4, 8, -6, 4];
        const tl = gsap.timeline({
          scrollTrigger: { trigger: grid, start: "top 92%", end: "top 22%", scrub: 1 },
        });
        cards.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          tl.fromTo(
            c,
            {
              x: cx - (r.left + r.width / 2),
              y: cy - (r.top + r.height / 2) + 80,
              rotate: rot[i % rot.length],
              scale: 0.82,
              zIndex: cards.length - i,
            },
            { x: 0, y: 0, rotate: 0, scale: 1, ease: "power3.inOut", duration: 1 },
            i * 0.06
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="amenities" className={`${s.amenities} theme-paper`} aria-labelledby="amenities-title">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className="t-hand hand-label" data-reveal="fade">
              Discover our amenities
            </p>
            <h2 id="amenities-title" className="t-h1" data-reveal="lines">
              Everything you need, nothing out of place
            </h2>
          </div>
          <p className={`t-lead ${s.lead}`} data-reveal="lines" data-delay="0.15">
            Artful design, a serene courtyard and a terrace made for slow moments. Every corner of Laiva is meant to be
            lived in, not just looked at.
          </p>
        </div>

        <ul className={s.grid}>
          {AMENITIES.map((a) => (
            <li key={a.key} className={s.card}>
              <div className={s.photo}>
                <img src={a.image} alt="" loading="lazy" className={s.img} />
              </div>
              <div className={s.cardBody}>
                <span className={s.icon} aria-hidden="true">
                  <Icon name={a.icon as IconName} size={26} stroke={1.25} />
                </span>
                <h3 className="t-h3">{a.title}</h3>
                <p className={`t-small ${s.text}`}>{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
