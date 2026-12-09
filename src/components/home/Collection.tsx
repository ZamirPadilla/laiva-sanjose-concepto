"use client";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { COLLECTION, HOTEL } from "@/lib/data";
import Logo from "../Logo";
import Icon from "../Icon";
import type { LogoName } from "@/lib/logos";
import s from "./Collection.module.css";

export default function Collection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  // drag-to-scroll on desktop
  useGSAP(
    () => {
      const el = track.current!;
      let down = false;
      let startX = 0;
      let startScroll = 0;
      let moved = false;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        down = true;
        moved = false;
        startX = e.clientX;
        startScroll = el.scrollLeft;
        el.classList.add(s.dragging);
      };
      const onMove = (e: PointerEvent) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        el.scrollLeft = startScroll - dx;
      };
      const onUp = () => {
        down = false;
        el.classList.remove(s.dragging);
      };
      const onClick = (e: MouseEvent) => {
        // swallow only the click that ends a mouse drag; keyboard activation (detail 0) always goes through
        if (moved && e.detail !== 0) {
          e.preventDefault();
          e.stopPropagation();
        }
        moved = false;
      };
      el.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      el.addEventListener("click", onClick, true);
      const cards = el.querySelectorAll(`.${s.card}`);
      gsap.fromTo(
        cards,
        { x: 120, opacity: 0, rotate: 2 },
        {
          x: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.4,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
      return () => {
        el.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        el.removeEventListener("click", onClick, true);
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} id="collection" className={`${s.collection} theme-crema`} aria-labelledby="collection-title">
      <div className="wrap">
        <div className={s.concierge} data-reveal="up">
          <figure className={`${s.cImg} media`}>
            <img src={asset("/media/arch/entry-lamp.avif")} alt="" loading="lazy" />
          </figure>
          <div className={s.cBody}>
            <p className="t-hand">Your concierge</p>
            <h2 className="t-h2">One message away, day or night.</h2>
            <p className={`t-body ${s.cText}`}>
              Tables, boats, guides, a late check-in or a birthday cake on the rooftop. Tell us and consider it done.
            </p>
            <div className={s.cActions}>
              <a href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" className="btn btn--rosa btn--oct oct">
                <Icon name="whatsapp" size={18} /> WhatsApp concierge
              </a>
              <div className={s.cPhones}>
                <a href={`tel:${HOTEL.concierge.tel}`}>
                  <span className="t-label">Concierge</span> {HOTEL.concierge.label}
                </a>
                <a href={`tel:${HOTEL.reservations.tel}`}>
                  <span className="t-label">Reservations</span> {HOTEL.reservations.label}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={s.head}>
          <div>
            <p className="t-hand hand-label" data-reveal="fade">
              Discover other destinations
            </p>
            <h2 id="collection-title" className="t-h1" data-reveal="lines">
              The Tasman Collection
            </h2>
          </div>
          <p className={`t-body ${s.lead}`} data-reveal="fade" data-delay="0.1">
            Laiva belongs to a family of houses across Mexico, each with its own story, all with the same spirit of
            place. <span className={s.dragHint}>Drag to explore →</span>
          </p>
        </div>
      </div>

      <ul ref={track} className={s.track}>
        {COLLECTION.map((c) => (
          <li key={c.key} className={s.card}>
            <a href={c.url} target="_blank" rel="noreferrer" className={`${s.stamp} stamp`} draggable={false}>
              <span className={s.stampInner}>
                <span className={s.photo}>
                  <img src={c.image} alt="" loading="lazy" draggable={false} />
                  <span className={s.postmark} aria-hidden="true">
                    <span>{c.place.split(",").pop()?.trim()}</span>
                  </span>
                </span>
                <span className={s.meta}>
                  <Logo name={c.key as LogoName} className={s.logo} label={c.name} />
                  <span className={`t-label ${s.place}`}>{c.place}</span>
                  <span className={`t-small ${s.text}`}>{c.text}</span>
                  <span className={`link ${s.cta}`}>
                    Discover <Icon name="arrowUpRight" />
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
