"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { gsap, SplitText, prefersReducedMotion, padMasks } from "@/lib/gsap";
import { HOTEL, REVIEWS } from "@/lib/data";
import Icon from "../Icon";
import s from "./Reviews.module.css";

export default function Reviews() {
  const [i, setI] = useState(0);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const paused = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    const split = SplitText.create(el, { type: "lines,words", mask: "lines", aria: "none" });
    padMasks(split.masks, 0.34, 0.34);
    const tw = gsap.from(split.words, {
      yPercent: 175,
      duration: 1.1,
      stagger: 0.018,
      ease: "expo.out",
      onComplete: () => split.revert(),
    });
    return () => {
      tw.kill();
      split.revert();
    };
  }, [i]);

  // auto-advance only while visible, never under reduced motion; hover and focus pause it
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 });
    if (section.current) io.observe(section.current);
    const t = setInterval(() => {
      if (visible && !paused.current) setI((v) => (v + 1) % REVIEWS.length);
    }, 7000);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  const r = REVIEWS[i];
  const go = (d: number) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length);

  return (
    <section
      ref={section}
      className={`${s.reviews} theme-vino`}
      aria-labelledby="reviews-title"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <img className={`engraving engraving--light ${s.ill}`} src={asset("/media/ill/biznaga.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className={`wrap ${s.grid}`}>
        <div className={s.side}>
          <p className="t-hand hand-label" data-reveal="fade">
            What guests are saying
          </p>
          <h2 id="reviews-title" className="t-h3" data-reveal="lines">
            Words from the house
          </h2>
          <div className={s.controls}>
            <button type="button" onClick={() => go(-1)} aria-label="Previous review">
              <Icon name="arrow" size={20} className={s.flip} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next review">
              <Icon name="arrow" size={20} />
            </button>
          </div>
        </div>

        <figure className={s.main}>
          <span className={s.mark} aria-hidden="true">
            “
          </span>
          <blockquote>
            <p ref={quoteRef} key={i} className={s.quote} lang={r.lang}>
              {r.text}
            </p>
          </blockquote>
          <figcaption className={s.caption}>
            <span className={s.name}>{r.name}</span>
            <span className="t-label">Guest review</span>
            <a href={HOTEL.maps} target="_blank" rel="noreferrer" className={`link ${s.more}`}>
              Read on Google <Icon name="arrowUpRight" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
