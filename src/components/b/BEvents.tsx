import Icon from "../Icon";
import { EVENTS, HOTEL } from "@/lib/data";
import s from "./BEvents.module.css";

export default function BEvents() {
  return (
    <section id="events" className={s.section} aria-labelledby="b-events">
      <header className={s.head}>
        <div>
          <p className={`b-hand ${s.hand}`} data-reveal="fade">
            Weddings, groups and retreats
          </p>
          <h2 id="b-events" className="b-title" data-reveal="lines">
            Gather at Laiva
          </h2>
        </div>
        <div className={s.side}>
          <p className="b-body" data-reveal="lines">
            Rose plaster, desert gardens and open sky, with signature cuisine, custom cocktails and a team that takes
            care of every detail.
          </p>
          <a className="b-btn" href={HOTEL.concierge.wa} target="_blank" rel="noopener noreferrer" data-reveal="fade">
            Plan an event <Icon name="arrow" size={16} />
          </a>
        </div>
      </header>

      <ul className={s.cols} data-stagger="0.09">
        {EVENTS.map((e) => (
          <li key={e.key} className={s.col} data-child>
            <div className={s.media}>
              <img src={e.image} alt="" loading="lazy" decoding="async" />
            </div>
            <h3 className={`b-title b-title--md ${s.title}`}>{e.title}</h3>
            <p className="b-small">{e.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
