"use client";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import s from "./Gallery.module.css";

type Tile = { src: string; alt: string; dx: -1 | 0 | 1; dy: -1 | 0 | 1 };

// 3 × 3 grid around the central patio; the patio opens to full bleed on scroll
const TILES: Tile[] = [
  { src: asset("/media/arch/circle-vertical.avif"), alt: "Pink stucco stairs rising past a circular opening", dx: -1, dy: -1 },
  { src: asset("/media/roof/pool-sun.avif"), alt: "The rooftop pool under a clear sky", dx: 0, dy: -1 },
  { src: asset("/media/arch/stairs-circle.avif"), alt: "A stair climbing a pink wall beside a round window", dx: 1, dy: -1 },
  { src: asset("/media/arch/entry-lamp.avif"), alt: "The entrance corridor with its sun-shaped lamp", dx: -1, dy: 0 },
  { src: asset("/media/arch/sphere.avif"), alt: "A mirrored sphere hanging in a pink light well", dx: 1, dy: 0 },
  { src: asset("/media/arch/facade-close.avif"), alt: "The stepped pink facade with its planters", dx: -1, dy: 1 },
  { src: asset("/media/arch/stairs-narrow.avif"), alt: "A narrow staircase lit from above", dx: 0, dy: 1 },
  { src: asset("/media/roof/night-pool-116.avif"), alt: "The rooftop pool glowing blue at dusk", dx: 1, dy: 1 },
];
const CENTER = { src: asset("/media/arch/patio-olive.avif"), alt: "The central patio, with an olive tree and woven chairs" };

// grid geometry (shared with the CSS): tile 27vw × 29vh on a 30vw × 32vh pitch
const TW = 27, TH = 29, PX = 30, PY = 32;

export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const el = root.current!;
        const stage = el.querySelector<HTMLElement>(`.${s.stage}`)!;
        const center = el.querySelector<HTMLElement>(`.${s.center}`)!;
        const centerImg = center.querySelector("img")!;
        const tiles = gsap.utils.toArray<HTMLElement>(`.${s.tile}`, el);
        // how much the centre tile grows on each axis to reach full bleed
        const kx = 100 / TW, ky = 100 / TH;

        // entrance: tiles rise in a soft wave as the stage arrives
        gsap.from(gsap.utils.toArray(`.${s.tileInner}`, el), {
          yPercent: 18,
          opacity: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: { each: 0.06, from: "center" },
          scrollTrigger: { trigger: stage, start: "top 75%", once: true },
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stage, start: "top top", end: "+=160%", pin: true, scrub: 0.9, invalidateOnRefresh: true },
        });
        const ix = (100 - TW) / 2, iy = (100 - TH) / 2;
        tl.fromTo(
          center,
          { clipPath: `inset(${iy}% ${ix}% ${iy}% ${ix}%)` },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" },
          0
        )
          .fromTo(centerImg, { scale: 1.18 }, { scale: 1, duration: 1, ease: "power2.inOut" }, 0);
        tiles.forEach((t) => {
          const dx = Number(t.dataset.dx), dy = Number(t.dataset.dy);
          tl.to(
            t,
            {
              x: () => dx * innerWidth * (PX / 100) * (kx - 1),
              y: () => dy * innerHeight * (PY / 100) * (ky - 1),
              duration: 1,
              ease: "power2.inOut",
            },
            0
          );
        });
        tl.fromTo(`.${s.plate}`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.78).to({}, { duration: 0.2 });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="gallery" className={`${s.gallery} theme-crema`} aria-labelledby="gallery-title">
      <div className={s.stage}>
        <ul className={s.grid}>
          {TILES.map((t) => (
            <li key={t.src} className={s.tile} data-dx={t.dx} data-dy={t.dy} style={{ "--dx": t.dx, "--dy": t.dy } as React.CSSProperties}>
              <div className={`${s.tileInner} media`}>
                <img src={t.src} alt={t.alt} loading="lazy" />
              </div>
            </li>
          ))}
        </ul>

        <div className={s.center}>
          <img src={CENTER.src} alt={CENTER.alt} loading="lazy" />
        </div>

        <div className={s.plate}>
          <p className="t-hand hand-label">The central patio</p>
          <h2 id="gallery-title" className="t-h3">
            Every corner feels like art.
          </h2>
          <p className="t-small muted">
            Rose plaster, desert light and an olive tree at the heart of the house: the patio is where every day at Laiva
            begins and ends.
          </p>
        </div>
      </div>
    </section>
  );
}
