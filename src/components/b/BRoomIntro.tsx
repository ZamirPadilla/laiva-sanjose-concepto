import { HOTEL, getRoom } from "@/lib/data";
import Icon from "../Icon";
import BBookButton from "./BBookButton";
import s from "./BRoomIntro.module.css";

/** WD camp intro: an indented statement, the story beside a small engraving, and a dark card of facts. */
export default function BRoomIntro({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  const facts = [
    { label: "Type", value: room.kind },
    { label: "Bedrooms", value: String(room.bedrooms) },
    { label: "Bathrooms", value: String(room.bathrooms) },
    { label: "Guests", value: `Up to ${room.guests}` },
  ];
  return (
    <section className={s.section} aria-labelledby="b-room-intro">
      <div className={s.statementWrap}>
        <p className={`b-hand ${s.label}`} data-reveal="fade">
          The plant behind the name
        </p>
        <h2 id="b-room-intro" className="b-statement" data-reveal="up">
          {room.line}
        </h2>
      </div>

      <div className={s.grid}>
        <figure className={s.plant} data-reveal="fade">
          <img className="b-sketch" src={room.ill} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <figcaption>
            <span className="b-hand">{room.plant}</span>
            <span className={`b-small ${s.latin}`}>{room.latin}</span>
          </figcaption>
        </figure>

        <div className={s.copy}>
          <p className="b-body" data-reveal="lines">
            {room.story}
          </p>
          <div className={s.actions} data-reveal="fade" data-delay="0.15">
            <BBookButton label={`Book the ${room.name}`} />
            <a className="b-link" href={HOTEL.reservations.wa} target="_blank" rel="noopener noreferrer">
              Ask reservations <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>

        <dl className={s.card} data-reveal="up" data-delay="0.1">
          {facts.map((f) => (
            <div key={f.label} className={s.fact}>
              <dt className="b-hand">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
