"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, padMasks, onReady, prefersReducedMotion } from "@/lib/gsap";

/**
 * Declarative scroll animations.
 *  data-reveal="lines|words|chars|up|fade|img"  (+ data-delay)
 *  data-stagger  → children with data-child rise in sequence
 *  data-parallax="0.2" → scrubbed vertical drift
 *  data-scrub-words → MDS-style word colour reveal tied to scroll
 */
export default function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) {
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-scrub-words]").forEach((el) => {
        el.style.opacity = "1";
        el.style.visibility = "visible";
      });
      return;
    }
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context((self) => {
        const q = <T extends HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

        q<HTMLElement>("[data-reveal]").forEach((el) => {
          const type = el.dataset.reveal;
          const delay = parseFloat(el.dataset.delay || "0");
          const start = el.dataset.start || "top 88%";
          const st = { trigger: el, start, once: true };

          if (type === "lines" || type === "words" || type === "chars") {
            // Split at the moment the text is reached (so lines match the current width), animate,
            // then revert to plain text: no mask stays around to clip accents or descenders.
            ScrollTrigger.create({
              trigger: el,
              start,
              once: true,
              onEnter: () =>
                self.add(() => {
                  const split = SplitText.create(el, {
                    type: type === "lines" ? "lines" : type === "words" ? "lines,words" : "lines,words,chars",
                    linesClass: "split-line",
                    mask: "lines",
                    // headings may carry an aria-label; paragraphs may not, so leave their text untouched for AT
                    aria: /^H[1-6]$/.test(el.tagName) ? "auto" : "none",
                  });
                  padMasks(split.masks, 0.34, 0.34);
                  gsap.set(el, { opacity: 1 });
                  const targets = type === "lines" ? split.lines : type === "words" ? split.words : split.chars;
                  gsap.from(targets, {
                    yPercent: 175,
                    duration: type === "chars" ? 1.1 : 1.35,
                    ease: "expo.out",
                    stagger: type === "lines" ? 0.09 : type === "words" ? 0.035 : 0.018,
                    delay,
                    onComplete: () => split.revert(),
                  });
                }),
            });
          } else if (type === "up") {
            // clearProps: a leftover transform would make the block its own stacking context and trap
            // popovers inside it (the room page date picker slid under the next section)
            gsap.fromTo(el, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, delay, scrollTrigger: st, clearProps: "transform" });
          } else if (type === "fade") {
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out", delay, scrollTrigger: st });
          } else if (type === "img") {
            const inner = el.querySelector("img, video");
            const tl = gsap.timeline({ scrollTrigger: st, delay });
            tl.fromTo(
              el,
              { clipPath: "inset(18% 12% 18% 12%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }
            );
            if (inner) tl.fromTo(inner, { scale: 1.32 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.1);
            // drop the finished clip so focus rings on revealed thumbnails are not cut off
            tl.set(el, { clearProps: "clipPath" });
          }
        });

        q<HTMLElement>("[data-stagger]").forEach((wrap) => {
          const kids = wrap.querySelectorAll("[data-child]");
          if (!kids.length) return;
          gsap.fromTo(
            kids,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.3,
              stagger: parseFloat(wrap.dataset.stagger || "0.1") || 0.1,
              scrollTrigger: { trigger: wrap, start: wrap.dataset.start || "top 85%", once: true },
            }
          );
        });

        q<HTMLElement>("[data-parallax]").forEach((el) => {
          const p = parseFloat(el.dataset.parallax || "0.15");
          gsap.fromTo(
            el,
            { yPercent: -p * 50 },
            {
              yPercent: p * 50,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        q<HTMLElement>("[data-scrub-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", wordsClass: "scrub-word", aria: "none" });
          gsap.set(el, { visibility: "visible" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
            }
          );
        });
      });
      ScrollTrigger.refresh();
    };

    let off = () => {};
    let raf = 0;
    document.fonts.ready.then(() => {
      // two frames: let the previous route's triggers finish tearing down first
      off = onReady(() => (raf = requestAnimationFrame(() => (raf = requestAnimationFrame(run)))));
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      off();
      window.removeEventListener("load", onLoad);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
