import { asset } from "@/lib/asset";
import { HOTEL } from "@/lib/data";
import Icon from "../Icon";
import s from "./ArtWalk.module.css";

const NEARBY = [
  { place: "Gallery District", note: "Studios and galleries a short walk away" },
  { place: "Plaza Mijares & the Mission", note: "The heart of the old town, around the corner" },
  { place: "Los Cabos Airport (SJD)", note: "About twenty minutes by car" },
];

export default function ArtWalk() {
  return (
    <section id="art-walk" className={`${s.art} theme-crema`} aria-labelledby="art-title">
      <div className={`wrap ${s.head}`}>
        <div className={s.title}>
          <p className="t-hand hand-label" data-reveal="fade">
            Thursdays in the Art District
          </p>
          <h2 id="art-title" className="t-h1" data-reveal="lines">
            Steps from the Art Walk
          </h2>
        </div>
        <div className={s.copy}>
          <p className="t-lead muted" data-reveal="lines" data-delay="0.1">
            On Thursday evenings from November to June, the historic centre of San José del Cabo becomes an open-air
            gallery. Studios open late, music drifts through the streets and the plaza glows beneath the Mission’s towers.
          </p>
          <a href={HOTEL.maps} target="_blank" rel="noreferrer" className="btn btn--oct oct" data-reveal="fade" data-delay="0.2">
            <Icon name="pin" size={18} /> Get directions
          </a>
        </div>
      </div>

      <div className="wrap">
        <figure className={`${s.band} media`} data-reveal="img">
          <img
            src={asset("/media/exp/artwalk.avif")}
            alt="Paintings on display along a street in the historic centre during the Art Walk"
            loading="lazy"
            data-parallax="0.12"
          />
          <figcaption className={`t-hand ${s.caption}`}>Art Walk, San José del Cabo</figcaption>
        </figure>

        <ul className={s.nearby} data-stagger="0.1">
          {NEARBY.map((n) => (
            <li key={n.place} data-child>
              <h3 className="t-h4">{n.place}</h3>
              <p className="t-small muted">{n.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
