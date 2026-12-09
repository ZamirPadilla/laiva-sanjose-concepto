import { asset } from "@/lib/asset";
import { HOTEL } from "@/lib/data";
import Icon, { type IconName } from "../Icon";
import s from "./RoomIncluded.module.css";

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: "pool", title: "Rooftop pool", text: "Loungers, desert grasses and city views above the historic centre." },
  { icon: "patio", title: "Central patio", text: "The heart of the house, for a slow coffee or an evening cocktail." },
  { icon: "cup", title: "Laiva Café", text: "Coffee and cacao brews, daily from 8 AM to 8 PM." },
  { icon: "glass", title: "Laiva Roof", text: "Crafted cocktails and the best sundown views downtown." },
  { icon: "whatsapp", title: "Concierge", text: "Tables, boats and guides, one message away." },
];

export default function RoomIncluded() {
  return (
    <section className={`${s.included} theme-noche`}>
      <img className={`engraving engraving--light ${s.ill}`} src={asset("/media/ill/cardon.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="wrap">
        <div className={s.head}>
          <p className="t-hand hand-label" data-reveal="fade">
            With every stay
          </p>
          <h2 className="t-h2" data-reveal="lines">
            The whole house is yours
          </h2>
        </div>
        <ul className={s.list} data-stagger="0.08">
          {ITEMS.map((it) => (
            <li key={it.title} data-child>
              <span className={s.icon}>
                <Icon name={it.icon} size={26} stroke={1.25} />
              </span>
              <h3 className="t-h4">{it.title}</h3>
              <p className="t-small muted">{it.text}</p>
            </li>
          ))}
        </ul>
        <p className={`t-small muted ${s.note}`}>
          Need something specific? Write to <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
        </p>
      </div>
    </section>
  );
}
