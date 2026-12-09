"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * SplitText masks clip at the line box. With display leading (0.78–1.05) that box is
 * shorter than the glyphs, so accents, descenders and round overshoots got shaved.
 * Grow the clip area with padding and cancel it with negative margin: layout is unchanged.
 * Reveals that start below the mask must then travel further (see the yPercent values).
 */
export function padMasks(masks: Element[] | undefined, top = 0.16, bottom = 0.26) {
  if (!masks?.length) return;
  gsap.set(masks, {
    paddingTop: `${top}em`,
    paddingBottom: `${bottom}em`,
    marginTop: `${-top}em`,
    marginBottom: `${-bottom}em`,
  });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** resolves once the preloader has finished (or immediately if it was skipped) */
export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const w = window as unknown as { __laivaReady?: boolean };
  if (w.__laivaReady) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("laiva:ready", h, { once: true });
  return () => window.removeEventListener("laiva:ready", h);
}

export function markReady() {
  const w = window as unknown as { __laivaReady?: boolean };
  w.__laivaReady = true;
  window.dispatchEvent(new Event("laiva:ready"));
}
