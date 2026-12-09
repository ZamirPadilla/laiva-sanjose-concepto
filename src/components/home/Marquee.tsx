"use client";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Logo from "../Logo";
import s from "./Marquee.module.css";

const ROW_A = ["Art", "Architecture", "Mystery", "Oasis"];
const ROW_B = [
  { w: "Rose plaster", img: asset("/media/arch/stairs-pots.avif") },
  { w: "Desert gardens", img: asset("/media/arch/patio-olive.avif") },
  { w: "Blue water", img: asset("/media/roof/pool-sun.avif") },
  { w: "Slow evenings", img: asset("/media/life/drinks-mission.avif") },
];

export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray<HTMLElement>(`.${s.row}`, root.current!);
      const tweens = rows.map((r, i) =>
        gsap.fromTo(
          r.querySelector(`.${s.inner}`),
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: i % 2 ? 46 : 38, ease: "none", repeat: -1 }
        )
      );
      // start deep into the loop: scrolling up runs the marquee backwards, and from time 0 it would hit the
      // start and stop
      tweens.forEach((t) => t.totalTime(t.duration() * 1000));
      // scroll velocity nudges the marquee speed and skew
      const skewTo = gsap.quickTo(rows, "skewX", { duration: 0.6, ease: "power3.out" });
      let settle: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const dir = self.direction;
          const boost = 1 + Math.min(Math.abs(v) / 500, 4);
          tweens.forEach((t) => gsap.to(t, { timeScale: boost * dir, duration: 0.25, overwrite: true }));
          skewTo(gsap.utils.clamp(-5, 5, v / -350));
          settle?.kill();
          settle = gsap.delayedCall(0.18, () => {
            tweens.forEach((t) => gsap.to(t, { timeScale: dir, duration: 1.1, overwrite: true }));
            skewTo(0);
          });
        },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`${s.marquee} theme-crema`} aria-label="Art, Architecture, Mystery, Oasis">
      <div className={`${s.row} ${s.rowA}`} aria-hidden="true">
        <div className={s.inner}>
          {[0, 1].map((k) => (
            <div key={k} className={s.group}>
              {ROW_A.map((w) => (
                <span key={w + k} className={s.item}>
                  <span className={s.word}>{w}</span>
                  <Logo name="sjIcon" className={s.icon} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className={`${s.row} ${s.rowB}`} aria-hidden="true">
        <div className={s.inner}>
          {[0, 1].map((k) => (
            <div key={k} className={s.group}>
              {ROW_B.map((x) => (
                <span key={x.w + k} className={s.item}>
                  <span className={s.word}>{x.w}</span>
                  <span className={s.thumb}>
                    <img src={x.img} alt="" loading="lazy" />
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
