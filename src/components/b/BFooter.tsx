"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../Logo";
import Icon from "../Icon";
import { COLLECTION, HOTEL } from "@/lib/data";
import type { LogoName } from "@/lib/logos";
import { openBooking, openFilm } from "./bus";
import s from "./BFooter.module.css";

/** WD footer: contact columns, a grid of action tiles, a giant wordmark and a row of sister marks. */
export default function BFooter() {
  const onHome = usePathname() === "/b/";
  const filmTile = (
    <>
      <img src={asset("/media/film-poster.jpg")} alt="" loading="lazy" decoding="async" />
      <span className={s.filmLabel}>
        Back to the film <Icon name="play" size={13} />
      </span>
    </>
  );
  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <Link href="/b/" className={s.mark} aria-label="LAIVA San José, home">
          <Logo name="laivaIcon" />
        </Link>

        <div className={s.cols}>
          <div className={s.col}>
            <p className={`b-hand ${s.colTitle}`}>Reservations</p>
            <a href={`tel:${HOTEL.reservations.tel}`}>{HOTEL.reservations.label}</a>
            <a href={HOTEL.reservations.wa} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>

            <p className={`b-hand ${s.colTitle}`}>Concierge</p>
            <a href={`tel:${HOTEL.concierge.tel}`}>{HOTEL.concierge.label}</a>
            <a href={HOTEL.concierge.wa} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>

          <div className={s.col}>
            <p className={`b-hand ${s.colTitle}`}>The house</p>
            <Link href="/b/#rooms">Rooms & suites</Link>
            <Link href="/b/#rooftop">Rooftop</Link>
            <Link href="/b/#dining">Restaurants & bars</Link>
            <Link href="/b/#experiences">Experiences</Link>
            <Link href="/b/#events">Events</Link>

            <p className={`b-hand ${s.colTitle}`}>Find us</p>
            <a href={HOTEL.maps} target="_blank" rel="noopener noreferrer">
              Calle Manuel Doblado 10, Centro
              <br />
              San José del Cabo, B.C.S.
            </a>
          </div>

          <div className={s.col} id="collection">
            <p className={`b-hand ${s.colTitle}`}>The Tasman Collection</p>
            {COLLECTION.map((c) => (
              <a key={c.key} href={c.url} target="_blank" rel="noopener noreferrer">
                {c.name}
              </a>
            ))}

            <p className={`b-hand ${s.colTitle}`}>Follow</p>
            <a href={HOTEL.instagram.url} target="_blank" rel="noopener noreferrer">
              Instagram {HOTEL.instagram.handle}
            </a>
          </div>
        </div>

        <div className={s.tiles}>
          {/* opens the film itself: in place on the home page, through /b/#film from a room page */}
          {onHome ? (
            <button type="button" className={`${s.tile} ${s.film}`} onClick={openFilm}>
              {filmTile}
            </button>
          ) : (
            <Link href="/b/#film" className={`${s.tile} ${s.film}`}>
              {filmTile}
            </Link>
          )}
          <Link href="/b/#rooms" className={s.tile}>
            Rooms & suites
          </Link>
          <button type="button" className={s.tile} onClick={openBooking}>
            Book your stay
          </button>
          <a className={`${s.tile} ${s.span}`} href={HOTEL.instagram.url} target="_blank" rel="noopener noreferrer">
            Follow {HOTEL.instagram.handle}
          </a>
        </div>
      </div>

      <p className={`b-giant ${s.word}`} aria-hidden="true">
        Laiva San José
      </p>

      <div className={s.bottom}>
        <ul className={s.marks} aria-label="Sister hotels">
          {COLLECTION.map((c) => (
            <li key={c.key} className={s[`m_${c.key}`]}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={c.name}>
                <Logo name={c.key as LogoName} />
              </a>
            </li>
          ))}
        </ul>
        <p className={`b-hand ${s.quote}`}>Built to be felt</p>
        <p className={s.legal}>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Tasman ·{" "}
          <Link href="/" className={s.legalLink}>
            Option A
          </Link>
        </p>
      </div>
      <p className={s.fine}>{HOTEL.legal}</p>
    </footer>
  );
}
