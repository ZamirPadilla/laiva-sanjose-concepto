"use client";
import { useState } from "react";
import { EVENTS, HOTEL } from "@/lib/data";
import Icon from "../Icon";
import s from "./Events.module.css";

/** List on the right, one framed photograph on the left that follows the hovered row. */
export default function Events() {
  const [active, setActive] = useState(0);

  return (
    <section id="events" className={`${s.events} theme-paper`} aria-labelledby="events-title">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className="t-hand hand-label" data-reveal="fade">
              Extraordinary comfort
            </p>
            <h2 id="events-title" className="t-h1" data-reveal="lines">
              Events & happenings
            </h2>
          </div>
          <a href={`mailto:${HOTEL.email}?subject=Event%20enquiry`} className="btn btn--oct oct" data-reveal="fade">
            Plan your event <Icon name="arrow" className="btn-arrow" />
          </a>
        </div>

        <div className={s.grid}>
          <div className={s.visual} aria-hidden="true">
            <div className={s.frame} data-reveal="img">
              {EVENTS.map((e, i) => (
                <img key={e.key} src={e.image} alt="" loading="lazy" className={i === active ? s.on : ""} />
              ))}
            </div>
          </div>

          <ul className={s.list}>
            {EVENTS.map((e, i) => (
              <li key={e.key} data-reveal="up">
                <a
                  href={`mailto:${HOTEL.email}?subject=${encodeURIComponent(e.title + " enquiry")}`}
                  className={`${s.row} ${i === active ? s.rowOn : ""}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <img src={e.image} alt="" loading="lazy" className={s.mobileImg} />
                  <span className={s.title}>{e.title}</span>
                  <span className={s.arrow}>
                    <Icon name="arrowUpRight" size={20} />
                  </span>
                  <span className={`t-small ${s.text}`}>{e.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className={s.feature} data-reveal="up">
          <div className={s.featureMeta}>
            <span className="t-label">Tasman events</span>
            <span className={`t-num ${s.featureDate}`}>Jan 2027</span>
          </div>
          <div>
            <h3 className="t-h3">Rosa Blanca opening</h3>
            <p className="t-small">
              The vibrant spirit of Mexican art meets the creative energy of Roma Norte, Mexico City. The newest
              chapter of the Tasman Collection.
            </p>
          </div>
          <span className={`t-hand ${s.featureHand}`}>Join the journey</span>
        </aside>
      </div>
    </section>
  );
}
