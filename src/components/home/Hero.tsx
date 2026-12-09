"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, onReady, prefersReducedMotion, padMasks } from "@/lib/gsap";
import BookingBar from "../BookingBar";
import Icon from "../Icon";
import s from "./Hero.module.css";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // the film only plays when motion is welcome; a visible control can always stop it (WCAG 2.2.2)
  useEffect(() => {
    const v = videoRef.current;
    if (!v || prefersReducedMotion()) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);
  // the title sits on top of the booking widget; its height changes with the layout (one row on desktop,
  // two on tablets), so the gap is measured instead of guessed and the letters never slide under it
  useEffect(() => {
    const el = root.current;
    const booking = el?.querySelector<HTMLElement>(`.${s.booking}`);
    if (!el || !booking) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--booking-h", `${booking.offsetHeight}px`));
    ro.observe(booking);
    return () => ro.disconnect();
  }, []);

  const toggleFilm = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  useGSAP(
    () => {
      const el = root.current!;
      const frame = el.querySelector<HTMLElement>(`.${s.frame}`)!;
      const video = el.querySelector<HTMLElement>(`.${s.video}`)!;
      const giant = el.querySelector<HTMLElement>(`.${s.giant}`)!;
      const reduce = prefersReducedMotion();

      // ---------- intro (after preloader) ----------
      // the letters rise inside masks, then the split is reverted so nothing clips them at rest
      const split = reduce ? null : SplitText.create(giant, { type: "chars", charsClass: s.char, mask: "chars", aria: "none" });
      if (split) padMasks(split.masks, 0.4, 0.36);
      gsap.set(giant, { visibility: "visible" });
      if (split) {
        gsap.set(split.chars, { yPercent: 210 });
        gsap.set(`.${s.intro}`, { opacity: 0, y: 24 });
        gsap.set(video, { scale: 1.22 });
      }
      const off = onReady(() => {
        if (!split) return;
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(video, { scale: 1, duration: 2.6, ease: "expo.out" }, 0)
          .to(split.chars, { yPercent: 0, duration: 1.7, stagger: 0.055, onComplete: () => split.revert() }, 0.15)
          .to(`.${s.intro}`, { opacity: 1, y: 0, duration: 1.4, stagger: 0.08 }, 0.55);
      });

      // ---------- scroll: video folds into the octagon window ----------
      if (reduce) return off;
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(min-width: 901px)", mobile: "(max-width: 900px)" },
        (c) => {
          const desktop = c.conditions?.desktop;
          const st = {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          };
          const p = { ix: 0, iy: 0, c: 0 };
          const vw = () => window.innerWidth;
          const vh = () => window.innerHeight;
          const target = () => ({
            ix: desktop ? vw() * 0.29 : vw() * 0.07,
            iy: desktop ? vh() * 0.16 : vh() * 0.22,
            c: desktop ? Math.min(vw() * 0.035, 56) : 26,
          });
          const apply = () => {
            const { ix, iy, c: ch } = p;
            frame.style.clipPath = `polygon(${ix + ch}px ${iy}px, calc(100% - ${ix + ch}px) ${iy}px, calc(100% - ${ix}px) ${iy + ch}px, calc(100% - ${ix}px) calc(100% - ${iy + ch}px), calc(100% - ${ix + ch}px) calc(100% - ${iy}px), ${ix + ch}px calc(100% - ${iy}px), ${ix}px calc(100% - ${iy + ch}px), ${ix}px ${iy + ch}px)`;
          };
          const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: "none" } });
          tl.to(p, { ...target(), duration: 1, ease: "power2.inOut", onUpdate: apply }, 0)
            .to(`.${s.inner}`, { scale: 1.12, duration: 1, ease: "power1.inOut" }, 0)
            .to(`.${s.shade}`, { opacity: 0.15, duration: 0.6 }, 0)
            .to(`.${s.content}`, { yPercent: -18, opacity: 0, duration: 0.42, ease: "power2.in" }, 0)
            // explicit start values: if the visitor scrolls during the intro, the half-faded intro state must
            // not become the scroll start (it left the booking widget transparent back at the top)
            .fromTo(
              [`.${s.booking}`, `.${s.film}`],
              { y: 0, opacity: 1 },
              { y: 60, opacity: 0, duration: 0.3, ease: "power2.in", immediateRender: false },
              0
            )
            .fromTo(`.${s.wordL}`, { xPercent: -40, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.38)
            .fromTo(`.${s.wordR}`, { xPercent: 40, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.38)
            .fromTo(`.${s.caption}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 0.62)
            .to({}, { duration: 0.25 });
          ScrollTrigger.addEventListener("refreshInit", apply);
          return () => {
            ScrollTrigger.removeEventListener("refreshInit", apply);
            frame.style.clipPath = "";
          };
        }
      );
      return () => {
        off();
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section data-dark-hero ref={root} className={s.hero} aria-label="Welcome">
      <div className={s.stage}>
        <div className={s.frame}>
          <div className={s.inner}>
            <video
              ref={videoRef}
              className={s.video}
              src={asset("/media/film.mp4")}
              poster={asset("/media/film-poster.jpg")}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
          <div className={s.shade} aria-hidden="true" />
        </div>

        <p className={`${s.word} ${s.wordL} f-display`} aria-hidden="true">
          Built to
        </p>
        <p className={`${s.word} ${s.wordR} f-display`} aria-hidden="true">
          be felt
        </p>
        <p className={`${s.caption} t-hand`} aria-hidden="true">
          Reimagining the heart of San José del Cabo
        </p>

        <div className={s.content}>
          <div className={s.titleWrap}>
            <p className={`${s.kicker} t-hand ${s.intro}`}>Architecture for the senses</p>
            <h1 className={s.h1}>
              <span className="sr-only">LAIVA San José, a boutique hotel in the historic centre of San José del Cabo</span>
              <span className={s.giant} aria-hidden="true">
                San José
              </span>
            </h1>
          </div>
        </div>

        <div className={`${s.booking} ${s.intro}`}>
          <BookingBar />
        </div>
        <button
          type="button"
          className={`${s.film} ${s.intro}`}
          onClick={toggleFilm}
          aria-label={playing ? "Pause the film" : "Play the film"}
        >
          <Icon name={playing ? "pause" : "play"} size={16} />
        </button>
      </div>
    </section>
  );
}
