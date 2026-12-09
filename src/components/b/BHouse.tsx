import { asset } from "@/lib/asset";
import Link from "next/link";
import Icon from "../Icon";
import { AMENITIES } from "@/lib/data";
import s from "./BHouse.module.css";

/** WD "Our season": a short note set in the sky of a photo whose top dissolves into the page. */
export default function BHouse() {
  return (
    <section className={s.section} id="house" aria-labelledby="b-house">
      <div className={s.note}>
        <h2 id="b-house" className="b-kicker">
          The house
        </h2>
        <p className="b-body" data-reveal="lines">
          At Laiva you’ll find artful design, a serene courtyard and a terrace made for slow moments. Lounge by the
          rooftop pool with city views, explore unique dining spots, or sip cocktails to live music at the bar.
        </p>
        <Link href="#rooms" className={`b-link ${s.link}`} data-reveal="fade" data-delay="0.2">
          Find your room <Icon name="arrow" size={15} />
        </Link>
      </div>

      <figure className={s.figure}>
        <img
          src={asset("/media/arch/facade-street.avif")}
          alt="The stepped rose-plaster façade of LAIVA San José on Calle Manuel Doblado"
          loading="lazy"
          decoding="async"
          data-parallax="0.12"
        />
      </figure>

      <ul className={s.list} aria-label="Around the house" data-stagger="0.07">
        {AMENITIES.map((a) => (
          <li key={a.key} data-child>
            <p className="b-hand">{a.title}</p>
            <p className="b-small">{a.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
