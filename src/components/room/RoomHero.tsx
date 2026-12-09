"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, SplitText, useGSAP, onReady, prefersReducedMotion, padMasks } from "@/lib/gsap";
import { BOOK_URL, getRoom } from "@/lib/data";
import Icon from "../Icon";
import s from "./RoomHero.module.css";

export default function RoomHero({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const title = root.current!.querySelector<HTMLElement>(`.${s.title}`)!;
      gsap.set(title, { visibility: "visible" });
      if (prefersReducedMotion()) return;
      // the letters rise inside masks, then the split is reverted so nothing clips them at rest
      const split = SplitText.create(title, { type: "chars", mask: "chars", aria: "none" });
      padMasks(split.masks, 0.4, 0.36);
      gsap.set(split.chars, { yPercent: 210 });
      gsap.set(`.${s.fade}`, { opacity: 0, y: 20 });
      gsap.set(`.${s.img}`, { scale: 1.2 });
      const off = onReady(() => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(`.${s.img}`, { scale: 1, duration: 2.4 }, 0)
          .to(split.chars, { yPercent: 0, duration: 1.6, stagger: 0.05, onComplete: () => split.revert() }, 0.2)
          .to(`.${s.fade}`, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.5);
      });
      gsap.to(`.${s.media}`, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      return off;
    },
    { scope: root, dependencies: [room.slug] }
  );

  return (
    <section data-dark-hero ref={root} className={s.hero}>
      <div className={s.media}>
        <img className={s.img} src={room.images[0]} alt={`${room.name} ${room.kind}`} />
      </div>
      <div className={s.shade} aria-hidden="true" />
      <div className={s.content}>
        <nav className={`${s.crumbs} ${s.fade}`} aria-label="Breadcrumb">
          <Link href="/">Laiva</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#rooms">Rooms</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">
            {room.name} {room.kind}
          </span>
        </nav>
        <div className={s.titleBlock}>
          <p className={`t-hand ${s.hand} ${s.fade}`}>
            {room.plant} · {room.latin}
          </p>
          <h1 className={s.h1}>
            <span className="sr-only">{room.name}</span>
            <span className={s.title} aria-hidden="true">
              {room.name}
            </span>
            <span className={`${s.kind} ${s.fade}`}>
              <span className={s.kindLabel}>{room.kind}</span>
            </span>
          </h1>
        </div>
        <div className={`${s.bar} ${s.fade}`}>
          <ul className={s.specs}>
            <li>
              <span className="t-label">Bedrooms</span>
              <span className="t-num">{room.bedrooms}</span>
            </li>
            <li>
              <span className="t-label">Bathrooms</span>
              <span className="t-num">{room.bathrooms}</span>
            </li>
            <li>
              <span className="t-label">Guests</span>
              <span className="t-num">Up to {room.guests}</span>
            </li>
          </ul>
          <a href={BOOK_URL} className="btn btn--rosa btn--oct oct">
            Book the {room.name} <Icon name="arrow" className="btn-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
