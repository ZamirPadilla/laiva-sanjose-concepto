"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, onReady, padMasks, prefersReducedMotion } from "@/lib/gsap";
import s from "./BFogHero.module.css";

/**
 * WD hero: full-bleed film or photo, one giant word along the bottom, a hand caption on the left
 * and an action on the right. Scrolling raises a warm haze that blurs the picture and dissolves
 * the word into the paper ground of the next section (WD does it with clouds).
 */
export default function BFogHero({
  id,
  media,
  giant,
  title,
  left,
  right,
  top,
}: {
  id?: string;
  media: React.ReactNode;
  giant: string;
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  top?: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const word = el.querySelector<HTMLElement>(`.${s.giant}`)!;
      const frame = el.querySelector<HTMLElement>(`.${s.stage}`)!;

      // fit the word to the frame width, capped so short words do not tower over the picture
      const fit = () => {
        word.style.fontSize = "100px";
        const w = word.scrollWidth;
        const target = frame.clientWidth - 2 * parseFloat(getComputedStyle(el).getPropertyValue("--b-frame") || "20");
        const size = Math.min((100 * target) / w, window.innerHeight * 0.34);
        word.style.fontSize = `${size}px`;
      };
      fit();
      const ro = new ResizeObserver(() => fit());
      ro.observe(frame);
      // measure again once Inter has swapped in: the fallback font is narrower and the word would overflow
      let alive = true;
      document.fonts?.ready.then(() => alive && fit());

      if (prefersReducedMotion()) {
        gsap.set([word, `.${s.intro}`], { visibility: "visible", opacity: 1 });
        return () => {
          alive = false;
          ro.disconnect();
        };
      }

      const split = SplitText.create(word, { type: "chars", mask: "chars", aria: "none" });
      padMasks(split.masks, 0.2, 0.2);
      gsap.set(word, { visibility: "visible" });
      gsap.set(split.chars, { yPercent: 150 });
      gsap.set(`.${s.intro}`, { opacity: 0, y: 14 });
      const off = onReady(() => {
        gsap
          .timeline()
          .to(split.chars, { yPercent: 0, duration: 1.7, stagger: 0.05, ease: "expo.out", onComplete: () => split.revert() }, 0.1)
          .to(`.${s.intro}`, { opacity: 1, y: 0, duration: 1.3, stagger: 0.08, ease: "expo.out" }, 0.55);
      });

      // the CSS parks the haze below the frame; take over that offset explicitly
      gsap.set(`.${s.fog}`, { y: 0, yPercent: 100 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          // finish while the next section is already rising into view: no empty paper screen
          end: "bottom 35%",
          scrub: true,
          // the header reads this to switch to its solid boxes once the haze has covered the picture
          onUpdate: (self) => el.toggleAttribute("data-b-dark", self.progress < 0.62),
        },
      });
      tl.to(`.${s.media}`, { scale: 1.1, filter: "blur(14px) saturate(0.75)", ease: "none" }, 0)
        .to(`.${s.fog}`, { yPercent: 0, ease: "power1.inOut" }, 0)
        .to(`.${s.wordWrap}`, { yPercent: -26, filter: "blur(12px)", opacity: 0, ease: "power1.in" }, 0.04)
        .to(`.${s.side}, .${s.topRow}`, { opacity: 0, y: -24, ease: "none", duration: 0.4 }, 0);

      return () => {
        alive = false;
        off();
        ro.disconnect();
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} id={id} className={s.hero} data-b-dark aria-label={title}>
      <div className={s.stage}>
        <div className={s.media}>{media}</div>
        <div className={s.shade} aria-hidden="true" />

        {/* outer boxes follow the scroll, inner ones play the entrance: never the same element */}
        {top && (
          <div className={s.topRow}>
            <div className={`${s.introRow} ${s.intro}`}>{top}</div>
          </div>
        )}
        {left && (
          <div className={`${s.side} ${s.left}`}>
            <div className={s.intro}>{left}</div>
          </div>
        )}
        {right && (
          <div className={`${s.side} ${s.right}`}>
            <div className={`${s.introRow} ${s.intro}`}>{right}</div>
          </div>
        )}

        <h1 className={s.h1}>
          <span className="sr-only">{title}</span>
          <span className={s.wordWrap} aria-hidden="true">
            <span className={`b-giant ${s.giant}`}>{giant}</span>
          </span>
        </h1>

        <div className={s.fog} aria-hidden="true" />
      </div>
    </section>
  );
}
