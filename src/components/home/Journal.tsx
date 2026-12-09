import { HOTEL, IG, JOURNAL } from "@/lib/data";
import Icon from "../Icon";
import s from "./Journal.module.css";

export default function Journal() {
  return (
    <section id="journal" className={`${s.journal} theme-paper`} aria-labelledby="journal-title">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className="t-hand hand-label" data-reveal="fade">
              Together, we make travelling look awesome
            </p>
            <h2 id="journal-title" className="t-h1" data-reveal="lines">
              The journal
            </h2>
          </div>
        </div>

        <div className={s.posts}>
          {JOURNAL.map((j, i) => (
            <a key={j.url} href={j.url} className={s.post}>
              <figure className={`${s.postImg} media`} data-reveal="img" data-delay={String(i * 0.12)}>
                <img src={j.image} alt="" loading="lazy" />
              </figure>
              <div className={s.postMeta}>
                <span className="t-label accent">{j.tag}</span>
              </div>
              <h3 className="t-h3" data-reveal="lines">
                {j.title}
              </h3>
              <p className={`t-body ${s.postText}`}>{j.text}</p>
              <span className="link">
                Read the story <Icon name="arrow" />
              </span>
            </a>
          ))}
        </div>

        <div className={s.ig}>
          <div className={s.igHead}>
            <p className="t-label muted">On Instagram</p>
            <a href={HOTEL.instagram.url} target="_blank" rel="noreferrer" className={`t-h3 ${s.igHandle}`}>
              {HOTEL.instagram.handle} <Icon name="arrowUpRight" size={28} />
            </a>
          </div>
          <ul className={s.igGrid} data-stagger="0.06">
            {IG.map((src, i) => (
              <li key={src} data-child>
                <a href={HOTEL.instagram.url} target="_blank" rel="noreferrer" className={`${s.igItem} media`} aria-label={`Instagram post ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" />
                  <span className={s.igOver} aria-hidden="true">
                    <Icon name="instagram" size={26} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
