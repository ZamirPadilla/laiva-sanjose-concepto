"use client";
import { asset } from "@/lib/asset";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { HOTEL, NAV } from "@/lib/data";
import Logo from "./Logo";
import Icon from "./Icon";
import s from "./Footer.module.css";

const SITE = "https://laivasanjose.betasman.com";
const COLLECTION_LIST = [
  { region: "Mexico City", items: [["Casa Tasman", "Condesa", "https://casa.betasman.com/"], ["Caliza Roma", "Roma Norte", "https://caliza.betasman.com/"], ["Santa Casa", "Roma Norte", "https://santacasa.betasman.com/"], ["Casa Talavera", "Roma Norte", "https://talavera.betasman.com/"], ["Ceiba", "Roma Norte", "https://ceiba.betasman.com/"]] },
  { region: "Baja California Sur", items: [["Ámina Wind Resort", "La Ventana", "https://amina.betasman.com/"], ["LAIVA San José", "San José del Cabo", "/"]] },
  { region: "Oaxaca", items: [["Casa Sal", "Puerto Escondido", "https://casasal.betasman.com/"]] },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        `.${s.wordmark} > span`,
        { yPercent: 55 },
        {
          yPercent: 0,
          ease: "none",
          // refreshPriority -1: the footer outlives page changes, so it must be measured after the new
          // page's pinned sections have added their spacing, not before
          scrollTrigger: { trigger: `.${s.wordmark}`, start: "top bottom", end: "bottom bottom", scrub: 0.6, refreshPriority: -1 },
        }
      );
    },
    { scope: root }
  );

  return (
    <footer ref={root} className={`${s.footer} theme-noche`}>
      <img className={`engraving engraving--light ${s.ill}`} src={asset("/media/ill/agave.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="wrap">
        <div className={s.top}>
          <div className={s.join}>
            <p className="t-hand hand-label">Join Tasman</p>
            <h2 className="t-h2">Letters from the desert, now and then.</h2>
            {sent ? (
              <p className={s.thanks} role="status">
                Thank you, you’re on the list. See you in San José.
              </p>
            ) : (
              <form
                className={s.form}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label className="sr-only" htmlFor="nl-email">
                  Email address
                </label>
                <input id="nl-email" type="email" required placeholder="Your email address" autoComplete="email" />
                <button type="submit" aria-label="Subscribe">
                  <Icon name="arrow" />
                </button>
              </form>
            )}
          </div>

          <div className={s.cols}>
            <div>
              <p className={`t-label ${s.colTitle}`}>Visit</p>
              <a href={HOTEL.maps} target="_blank" rel="noreferrer" className={s.addr}>
                {HOTEL.address}
              </a>
              <a href={HOTEL.maps} target="_blank" rel="noreferrer" className={`link ${s.mapLink}`}>
                Open in Google Maps <Icon name="arrowUpRight" />
              </a>
            </div>
            <div>
              <p className={`t-label ${s.colTitle}`}>Talk to us</p>
              <ul className={s.list}>
                <li>
                  <span className="muted">Concierge</span>
                  <a href={`tel:${HOTEL.concierge.tel}`}>{HOTEL.concierge.label}</a>
                </li>
                <li>
                  <span className="muted">Reservations</span>
                  <a href={`tel:${HOTEL.reservations.tel}`}>{HOTEL.reservations.label}</a>
                </li>
                <li>
                  <span className="muted">Email</span>
                  <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
                </li>
              </ul>
            </div>
            <div>
              <p className={`t-label ${s.colTitle}`}>Explore</p>
              <ul className={s.list}>
                {NAV.map((n) => (
                  <li key={n.label}>
                    <Link href={n.href}>{n.label}</Link>
                  </li>
                ))}
                <li>
                  <a href={`${SITE}/promos`}>Promos</a>
                </li>
              </ul>
            </div>
            <div className={s.collection}>
              <p className={`t-label ${s.colTitle}`}>The Tasman Collection</p>
              {COLLECTION_LIST.map((g) => (
                <div key={g.region} className={s.group}>
                  <p className="muted t-small">{g.region}</p>
                  <ul className={s.list}>
                    {g.items.map(([name, area, url]) => (
                      <li key={name}>
                        <a href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                          {name} <span className="muted">· {area}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={s.wordmark} aria-hidden="true">
        <span>
          <Logo name="laivaWord" />
        </span>
      </div>

      <div className="wrap">
        <div className={s.bottom}>
          <div className={s.socials}>
            <a href={HOTEL.instagram.url} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Icon name="instagram" size={20} />
            </a>
            <a href={HOTEL.concierge.wa} target="_blank" rel="noreferrer" aria-label="WhatsApp concierge">
              <Icon name="whatsapp" size={20} />
            </a>
            <a href={`mailto:${HOTEL.email}`} aria-label="Email">
              <Icon name="mail" size={20} />
            </a>
          </div>
          <ul className={s.legalLinks}>
            <li>
              <a href={`${SITE}/privacy-policy`}>Privacy policy</a>
            </li>
            <li>
              <a href={`${SITE}/terms-and-conditions`}>Terms of use</a>
            </li>
            <li>
              <a href={`${SITE}/terms-and-conditions#cancellation-policy`}>Cancellation & payments</a>
            </li>
            <li>
              <a href={`${SITE}/about-us`}>About us</a>
            </li>
          </ul>
          <a href="https://www.betasman.com/" target="_blank" rel="noreferrer" className={s.tasman} aria-label="Tasman">
            <Logo name="tasman" />
          </a>
        </div>
        <p className={s.legal}>
          {HOTEL.legal} · © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Tasman. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
