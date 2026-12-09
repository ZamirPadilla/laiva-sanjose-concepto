import { HOTEL } from "@/lib/data";
import s from "./BRoomIncluded.module.css";

const ITEMS = [
  { title: "Rooftop pool", text: "Loungers, desert grasses and city views above the historic centre." },
  { title: "Central patio", text: "The heart of the house, for a slow coffee or an evening cocktail." },
  { title: "Laiva Café", text: "Coffee and cacao brews, daily from 8 AM to 8 PM." },
  { title: "Laiva Roof", text: "Crafted cocktails and the best sundown views downtown." },
  { title: "Concierge", text: "Tables, boats and guides, one message away." },
];

export default function BRoomIncluded() {
  return (
    <section className={s.section} aria-labelledby="b-included">
      <header className={s.head}>
        <p className={`b-hand ${s.hand}`} data-reveal="fade">
          With every stay
        </p>
        <h2 id="b-included" className="b-title" data-reveal="lines">
          The whole house is yours
        </h2>
      </header>
      <ul className={s.list} data-stagger="0.08">
        {ITEMS.map((it) => (
          <li key={it.title} className={s.item} data-child>
            <h3 className="b-hand">{it.title}</h3>
            <p className="b-small">{it.text}</p>
          </li>
        ))}
      </ul>
      <p className={`b-small ${s.note}`}>
        Need something specific? Write to <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
      </p>
    </section>
  );
}
