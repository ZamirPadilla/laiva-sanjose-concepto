"use client";
import { useEffect, useRef } from "react";
import { gsap, markReady, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import Logo from "./Logo";
import s from "./Preloader.module.css";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const seen = document.documentElement.classList.contains("seen");
    if (seen || prefersReducedMotion()) {
      el.style.display = "none";
      markReady();
      return;
    }
    try {
      sessionStorage.setItem("laiva-seen", "1");
    } catch {}
    document.documentElement.style.overflow = "hidden";
    const lenisStopTimer = setTimeout(() => getLenis()?.stop(), 0);

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        el.style.display = "none";
      },
    });
    // logo-only intro: icon draws up, wordmark rises, hand line fades, then the rosa curtain lifts
    tl.set(el, { autoAlpha: 1 })
      .from(`.${s.icon}`, { yPercent: 40, clipPath: "inset(100% 0 0 0)", duration: 1.4 }, 0.15)
      .from(`.${s.word} > *`, { yPercent: 105, duration: 1.4 }, 0.35)
      .from(`.${s.line}`, { opacity: 0, y: 10, duration: 1 }, 0.75)
      .to(`.${s.inner}`, { yPercent: -14, opacity: 0, duration: 0.8, ease: "power3.in" }, 1.85)
      .add(() => {
        document.documentElement.style.overflow = "";
        getLenis()?.start();
        markReady();
      }, 2.35)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.15, ease: "expo.inOut" }, 2.15);

    return () => {
      clearTimeout(lenisStopTimer);
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className={s.root} aria-hidden="true">
      <div className={s.inner}>
        <div className={s.icon}>
          <Logo name="sjIcon" />
        </div>
        <div className={s.word}>
          <span>
            <Logo name="laiva" />
          </span>
        </div>
        <p className={`t-hand ${s.line}`}>Architecture for the senses</p>
      </div>
    </div>
  );
}
