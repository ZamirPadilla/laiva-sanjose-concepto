import { asset } from "@/lib/asset";
import { VENUES } from "@/lib/data";
import s from "./BDining.module.css";

const fmt = (hours: readonly (readonly [string, string])[]) =>
  hours.map(([d, h]) => `${d}, ${h}`).join(" · ");

export default function BDining() {
  return (
    <section id="dining" className={s.section} aria-labelledby="b-dining">
      <header className={s.head}>
        <h2 id="b-dining" className="b-title" data-reveal="lines">
          Our tables
        </h2>
        <img className={`b-sketch ${s.sketch}`} src={asset("/media/ill/agave.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <p className={`b-body ${s.lead}`} data-reveal="lines">
          A restaurant, a cocktail bar, a rooftop bar and a coffee bar, all under one rose-plaster roof.
        </p>
      </header>

      <ul className={s.grid} data-stagger="0.09">
        {VENUES.map((v) => (
          <li key={v.key} id={`venue-${v.key}`} className={s.item} data-child>
            <figure className={s.media}>
              <img className={s.img} src={v.images[0]} alt="" loading="lazy" decoding="async" />
              <img className={s.logo} src={v.logo} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            </figure>
            <p className={`b-kicker ${s.type}`}>{v.type}</p>
            <h3 className={`b-title b-title--md ${s.name}`}>{v.name}</h3>
            <p className={`b-hand ${s.tagline}`} lang={v.taglineLang}>
              {v.tagline}
            </p>
            <p className={`b-small ${s.text}`}>{v.text}</p>
            <p className={`b-small ${s.hours}`}>{fmt(v.hours)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
