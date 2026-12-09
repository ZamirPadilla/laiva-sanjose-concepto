import { asset } from "@/lib/asset";
import { VENUES } from "@/lib/data";
import s from "./BRooftop.module.css";

const roof = VENUES.find((v) => v.key === "roof")!;
const hours = roof.hours.map(([d, h]) => `${d}, ${h}`);

/** A WD full-bleed moment: one photograph, one title, a small note in the corner. */
export default function BRooftop() {
  return (
    <section id="rooftop" className={s.section} data-b-dark aria-labelledby="b-roof">
      <div className={s.media}>
        <img
          src={asset("/media/roof/pool-mission.avif")}
          alt="The rooftop pool at LAIVA San José, with the bell towers of the Mission beyond"
          loading="lazy"
          decoding="async"
          data-parallax="0.16"
        />
      </div>
      <div className={s.shade} aria-hidden="true" />
      <h2 id="b-roof" className={`b-title b-title--xl ${s.title}`} data-reveal="up">
        The rooftop
      </h2>
      <div className={s.note} data-reveal="up" data-delay="0.15">
        <p className="b-kicker">Above the old town</p>
        <p className="b-small">
          A long blue line above the rooftops, with loungers, desert grasses and San José city views. At sundown,
          Laiva Roof pours crafted cocktails with the Mission’s bell towers on one side and the sierra on the other.
        </p>
        <ul className={s.hours} aria-label="Laiva Roof opening hours">
          {hours.map((h) => (
            <li key={h} className="b-small">
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
