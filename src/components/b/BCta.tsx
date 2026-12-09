"use client";
import { asset } from "@/lib/asset";
import Icon from "../Icon";
import { HOTEL } from "@/lib/data";
import { openBooking } from "./bus";
import s from "./BCta.module.css";

export default function BCta({ title = "Start planning your stay", image = asset("/media/roof/pool-sunset.avif") }: { title?: string; image?: string }) {
  return (
    <section className={s.section} data-b-dark aria-labelledby="b-cta">
      <div className={s.media}>
        <img src={image} alt="" loading="lazy" decoding="async" data-parallax="0.14" />
      </div>
      <div className={s.shade} aria-hidden="true" />
      <div className={s.inner}>
        <h2 id="b-cta" className={`b-title ${s.title}`} data-reveal="lines">
          {title}
        </h2>
        <div className={s.actions} data-reveal="fade" data-delay="0.2">
          <button type="button" className="b-btn b-btn--glass" onClick={openBooking}>
            Book your stay <Icon name="arrow" size={16} />
          </button>
          <a className={`b-link ${s.link}`} href={HOTEL.concierge.wa} target="_blank" rel="noopener noreferrer">
            Talk to the concierge <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
