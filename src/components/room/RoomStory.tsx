import { HOTEL, getRoom } from "@/lib/data";
import BookingBar from "../BookingBar";
import Icon from "../Icon";
import s from "./RoomStory.module.css";

export default function RoomStory({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  return (
    <section className={`${s.story} theme-crema`}>
      <div className={`wrap ${s.grid}`}>
        <figure className={s.plant}>
          <div className={s.plantFrame}>
            <img src={room.ill} alt="" className={s.ill} data-parallax="0.2" />
          </div>
          <figcaption>
            <span className="t-hand">{room.plant}</span>
            <span className={s.latin}>{room.latin}</span>
          </figcaption>
        </figure>

        <div className={s.copy}>
          <p className="t-label kicker" data-reveal="fade">
            The plant behind the name
          </p>
          <h2 className="t-h2" data-reveal="lines">
            {room.line}
          </h2>
          <p className={`t-lead ${s.text}`} data-reveal="lines" data-delay="0.1">
            {room.story}
          </p>

          <dl className={s.facts} data-stagger="0.08">
            <div data-child>
              <dt className="t-label">Type</dt>
              <dd>{room.kind}</dd>
            </div>
            <div data-child>
              <dt className="t-label">Bedrooms</dt>
              <dd>{room.bedrooms}</dd>
            </div>
            <div data-child>
              <dt className="t-label">Bathrooms</dt>
              <dd>{room.bathrooms}</dd>
            </div>
            <div data-child>
              <dt className="t-label">Guests</dt>
              <dd>Up to {room.guests}</dd>
            </div>
          </dl>

          <div className={s.book} data-reveal="up">
            <p className="t-label muted">Check availability</p>
            <BookingBar variant="inline" />
            <a href={HOTEL.reservations.wa} target="_blank" rel="noreferrer" className={`link ${s.ask}`}>
              <Icon name="whatsapp" size={16} /> Questions about the {room.name}? Ask reservations
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
