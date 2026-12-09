"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { BOOK_URL, HOTEL, ROOMS } from "@/lib/data";
import Icon from "../Icon";
import s from "./Rooms.module.css";

export default function Rooms() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const el = root.current!;
        const track = el.querySelector<HTMLElement>(`.${s.track}`)!;
        const cards = gsap.utils.toArray<HTMLElement>(`.${s.card}`, el);
        const dist = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // keyboard: tabbing to a card off to the side scrolls the page to where that card is in view
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>(`.${s.card}`);
          const st = tween.scrollTrigger;
          if (!card || !st) return;
          const target = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2;
          const p = gsap.utils.clamp(0, 1, target / dist());
          const y = st.start + p * (st.end - st.start);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        };
        track.addEventListener("focusin", onFocus);

        // per-card parallax inside the moving track
        cards.forEach((card) => {
          const img = card.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
        return () => track.removeEventListener("focusin", onFocus);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="rooms" className={`${s.rooms} theme-rosa`} aria-labelledby="rooms-title">
      <div className={s.track}>
        <header className={s.intro}>
          <p className="t-hand hand-label" data-reveal="fade">
            Discover our accommodations
          </p>
          <h2 id="rooms-title" className="t-h2" data-reveal="lines">
            Nine rooms, named after the desert
          </h2>
          <p className={`t-body ${s.introText}`} data-reveal="fade" data-delay="0.2">
            Cardón, Damiana, Torote, Biznaga… Every room and suite takes the name of a native Baja plant, and some of
            its character. Rose plaster, soft linen, and light that moves slowly through the day.
          </p>
        </header>

        <ul className={s.list}>
          {ROOMS.map((r) => (
            <li key={r.slug} className={s.card}>
              <Link href={`/rooms/${r.slug}`} className={s.mediaLink} aria-label={`${r.name} ${r.kind}`}>
                <figure className={s.media}>
                  <img src={r.images[0]} alt={`${r.name} ${r.kind} interior`} loading="lazy" />
                </figure>
              </Link>
              <div className={s.info}>
                <div className={s.nameRow}>
                  <div>
                    <h3 className="t-h3">
                      {r.name} <span className={s.kind}>{r.kind}</span>
                    </h3>
                    <p className={s.latin}>
                      {r.plant} · <em>{r.latin}</em>
                    </p>
                  </div>
                  <img className={s.ill} src={r.ill.replace("/ill/", "/ill/sm/")} alt="" loading="lazy" />
                </div>
                <ul className={s.specs}>
                  <li>
                    {r.bedrooms} Bedroom
                  </li>
                  <li>
                    {r.bathrooms} Bathroom
                  </li>
                  <li>
                    Up to {r.guests} guests
                  </li>
                </ul>
                <div className={s.ctas}>
                  <Link href={`/rooms/${r.slug}`} className="link">
                    Discover <Icon name="arrow" />
                  </Link>
                  <a href={BOOK_URL} className={`btn btn--sm btn--oct oct ${s.bookBtn}`}>
                    Book
                  </a>
                </div>
              </div>
            </li>
          ))}
          <li className={`${s.card} ${s.endCard}`}>
            <div className={s.endInner}>
              <p className="t-hand">Not sure which one?</p>
              <p className="t-h3">Our concierge will match you with your room.</p>
              <a href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" className="btn btn--crema btn--oct oct">
                <Icon name="whatsapp" size={18} /> Chat on WhatsApp
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
