import { REVIEWS } from "@/lib/data";
import s from "./BQuote.module.css";

/** WD's founder note, here a guest's words: small, indented, signed by hand. */
export default function BQuote() {
  const r = REVIEWS[0];
  return (
    <section className={s.section} aria-label="A guest’s words">
      <figure className={s.fig} data-reveal="up">
        <span className={s.mark} aria-hidden="true">
          “
        </span>
        <blockquote className={s.quote}>
          <p>{r.text}</p>
        </blockquote>
        <figcaption className={s.cap}>
          <span className={s.sign}>{r.name}</span>
          <span className="b-kicker">Guest review</span>
        </figcaption>
      </figure>
    </section>
  );
}
