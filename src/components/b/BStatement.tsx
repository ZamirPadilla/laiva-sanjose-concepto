import { asset } from "@/lib/asset";
import s from "./BStatement.module.css";

/** WD intro: a hand caption with a sketch tucked into the indent, then an uppercase statement. */
export default function BStatement() {
  return (
    <section className={s.section} id="welcome" aria-labelledby="b-welcome">
      <div className={s.block}>
        <div className={s.label} aria-hidden="true">
          <img className={`b-sketch ${s.sketch}`} src={asset("/media/ill/palm.webp")} alt="" loading="lazy" decoding="async" />
          <p className="b-hand">Welcome to Laiva</p>
        </div>
        <h2 id="b-welcome" className={`b-statement ${s.text}`} data-scrub-words>
          Reimagining the heart of San José del Cabo, a pink sanctuary of light, shadow and desert gardens,{" "}
          <span className={s.tail}>designed to become a local icon among the historic treasures of the old town.</span>
        </h2>
      </div>
    </section>
  );
}
