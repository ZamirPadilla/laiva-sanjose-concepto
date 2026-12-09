"use client";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { ROOMS } from "@/lib/data";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import BRoomCard from "./BRoomCard";
import s from "./BRooms.module.css";

/**
 * WD "Our camps": a photo opens from the centre to full bleed under a big title, then the
 * rooms travel across it as cards while the picture stays pinned behind them.
 */
export default function BRooms() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const el = root.current!;
        const row = el.querySelector<HTMLElement>(`.${s.row}`)!;
        const H = () => window.innerHeight;
        const dist = () => row.scrollWidth - window.innerWidth;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${H() * 1.2 + dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => el.toggleAttribute("data-b-dark", self.progress > (H() * 0.7) / (H() * 1.2 + dist())),
          },
        });
        // timeline units: 1 = one screen of scroll; the card run lasts dist/H units so it moves 1:1 with the wheel
        const run = dist() / H();
        tl.fromTo(`.${s.bg}`, { clipPath: "inset(17% 23% 17% 23%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0)
          .fromTo(`.${s.bgImg}`, { scale: 1.28 }, { scale: 1, duration: 1 }, 0)
          .fromTo(`.${s.title}`, { scale: 0.82 }, { scale: 1, duration: 1 }, 0)
          .fromTo(`.${s.note}`, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 }, 0.7)
          .to(`.${s.title}, .${s.note}`, { opacity: 0, y: -30, duration: 0.25 }, 1.05)
          .to(`.${s.bgImg}`, { filter: "blur(6px) brightness(0.74) saturate(0.85)", duration: 0.3 }, 1.0)
          .fromTo(row, { x: 0 }, { x: () => -dist(), duration: run }, 1.2);

        // keyboard: a focused card scrolls the page to where it sits in the middle of the screen
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>("[data-room-card]");
          const st = tl.scrollTrigger;
          if (!card || !st) return;
          const x = gsap.utils.clamp(0, dist(), card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2);
          const time = 1.2 + (x / dist()) * run;
          const y = st.start + (time / tl.duration()) * (st.end - st.start);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        };
        row.addEventListener("focusin", onFocus);
        return () => row.removeEventListener("focusin", onFocus);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="rooms" className={s.section} aria-labelledby="b-rooms">
      <div className={s.bg}>
        <img className={s.bgImg} src={asset("/media/arch/patio-long.avif")} alt="" loading="lazy" decoding="async" />
        <div className={s.shade} aria-hidden="true" />
        <h2 id="b-rooms" className={`b-title b-title--xl ${s.title}`}>
          Our rooms
        </h2>
        <div className={s.note}>
          <p className="b-kicker">Nine rooms & suites</p>
          <p className="b-small">
            Each one is named after a native plant of Baja California and dressed in rose plaster, warm wood and
            filtered light.
          </p>
        </div>
      </div>

      <div className={s.rowWrap}>
      <ul className={s.row}>
        {ROOMS.map((r) => (
          <li key={r.slug} className={s.item}>
            <BRoomCard room={r} className={s.card} />
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
