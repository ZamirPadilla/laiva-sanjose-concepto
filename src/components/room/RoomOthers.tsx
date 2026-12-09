import Link from "next/link";
import { BOOK_URL, ROOMS, getRoom } from "@/lib/data";
import Icon from "../Icon";
import s from "./RoomOthers.module.css";

export default function RoomOthers({ slug }: { slug: string }) {
  const { room: current, index } = getRoom(slug);
  const rooms = [1, 2, 3].map((k) => ROOMS[(index + k) % ROOMS.length]);
  return (
    <section className={`${s.others} theme-rosa`}>
      <div className="wrap">
        <div className={s.cta}>
          <p className="t-hand hand-label" data-reveal="fade">
            Ready when you are
          </p>
          <h2 className="t-h1" data-reveal="lines">
            Stay in the {current.name}
          </h2>
          <a href={BOOK_URL} className="btn btn--oct oct" data-reveal="fade" data-delay="0.15">
            Book your stay <Icon name="arrow" className="btn-arrow" />
          </a>
        </div>

        <div className={s.head}>
          <span className="t-label">Other rooms & suites</span>
          <Link href="/#rooms" className="link">
            All nine <Icon name="arrow" />
          </Link>
        </div>
        <ul className={s.list} data-stagger="0.1">
          {rooms.map((r) => (
            <li key={r.slug} data-child>
              <Link href={`/rooms/${r.slug}`} className={s.card}>
                <figure className={`${s.media} media`}>
                  <img src={r.images[0]} alt={`${r.name} ${r.kind}`} loading="lazy" />
                </figure>
                <div className={s.meta}>
                  <div>
                    <h3 className="t-h3">
                      {r.name} <span className={s.kind}>{r.kind}</span>
                    </h3>
                    <p className="t-small">
                      {r.plant} · up to {r.guests} guests
                    </p>
                  </div>
                  <img src={r.ill.replace("/ill/", "/ill/sm/")} alt="" className={s.ill} loading="lazy" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
