"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { getLenis, setLenis } from "@/lib/lenis";
import { usePathname } from "next/navigation";

// anchors honour CSS scroll-margin-top, so a target can ask to land below the fixed header
const margin = (el: Element) => -(parseFloat(getComputedStyle(el).scrollMarginTop) || 0);

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // smooth in-page anchors
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!href.includes("#")) return;
      // same-page anchors only ("#x", "/#x" on A's home, "/b/#x" on B's home)
      const url = new URL(href, window.location.href);
      const norm = (p: string) => (p.endsWith("/") ? p : `${p}/`);
      if (norm(url.pathname) !== norm(window.location.pathname)) return;
      const hash = url.hash;
      if (!hash || hash === "#" || hash === "#main") return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      // links inside the menus are clicked while the open menu has Lenis stopped, and lenis.start()
      // cancels any running scroll: wait (a few frames at most) until the menu has handed Lenis back
      let frames = 0;
      const glide = () => {
        if (lenis.isStopped && frames++ < 30) return void requestAnimationFrame(glide);
        lenis.scrollTo(el as HTMLElement, { offset: margin(el), duration: 1.8, force: true });
      };
      requestAnimationFrame(glide);
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Where each page was left. Saved when a link is followed or Back/Forward is pressed: both happen
  // before the next page renders, so window.scrollY still belongs to the page being left.
  const rendered = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  const popped = useRef(false);
  useEffect(() => {
    const save = () => positions.current.set(rendered.current, window.scrollY);
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.("a[href]")) save();
    };
    let t: ReturnType<typeof setTimeout> | undefined;
    const onPop = () => {
      save();
      popped.current = true;
      // a Back that only changes the hash never reaches the pathname effect: forget it
      clearTimeout(t);
      t = setTimeout(() => (popped.current = false), 1500);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(t);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // New page: a followed link starts at the top (or at its #section); Back and Forward return to where
  // the page was left. Lenis keeps easing toward the previous page's position if the click happened
  // mid-scroll, so its target is always reset, not just the window.
  useEffect(() => {
    rendered.current = pathname;
    const lenis = getLenis();
    const back = popped.current;
    popped.current = false;
    const hash = window.location.hash;
    const go = (to: number | HTMLElement) => {
      if (lenis) lenis.scrollTo(to, { immediate: true, force: true, offset: typeof to === "number" ? 0 : margin(to) });
      else if (typeof to === "number") window.scrollTo(0, to);
      else to.scrollIntoView();
    };
    const target = (): number | HTMLElement => {
      if (back) return positions.current.get(pathname) ?? 0;
      if (hash && hash !== "#main") {
        try {
          const el = document.querySelector<HTMLElement>(hash);
          if (el) return el;
        } catch {
          /* not a valid selector: top of the page */
        }
      }
      return 0;
    };
    const settled = back || (hash && hash !== "#main");
    // stop any easing right away: to the top for a plain link, in place until the layout is measured otherwise
    go(settled ? window.scrollY : 0);
    if (!settled) window.scrollTo(0, 0);
    // pinned sections add their spacing on mount: measure, then land (and once more when late images settle)
    const raf = requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
      if (settled) go(target());
    });
    const t = settled ? setTimeout(() => go(target()), 350) : undefined;
    return () => {
      cancelAnimationFrame(raf);
      if (t) clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
