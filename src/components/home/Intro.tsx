import { asset } from "@/lib/asset";
import Icon from "../Icon";
import s from "./Intro.module.css";

export default function Intro() {
  return (
    <section id="intro" className={`${s.intro} theme-crema`}>
      <img className={`engraving ${s.ill}`} src={asset("/media/ill/palm.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" data-parallax="0.35" />

      <div className="wrap">
        <div className={s.head}>
          <p className="t-hand hand-label" data-reveal="fade">
            Welcome to Laiva
          </p>
        </div>

        <p className={`t-statement ${s.statement}`} data-scrub-words>
          Reimagining the heart of San José del Cabo: a pink sanctuary of light, shadow and desert gardens, designed to
          become a local icon among the historic treasures of the old town.
        </p>

        <div className={s.body}>
          <div className={s.lead}>
            <p className="t-lead" data-reveal="lines">
              At Laiva you’ll experience artful design, a serene courtyard and a terrace made for slow moments. Lounge by
              the rooftop pool with city views, explore unique dining spots, or sip cocktails to live music at the bar.
            </p>
            <a href="#gallery" className="link" data-reveal="fade" data-delay="0.2">
              Walk through the house <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
