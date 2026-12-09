"use client";
import { asset } from "@/lib/asset";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "../Icon";
import { BOOK_URL, HOTEL, ROOMS } from "@/lib/data";
import { getLenis } from "@/lib/lenis";
import { BOOK_EVENT, openBooking } from "./bus";
import s from "./BBooking.module.css";

const MAX_GUESTS = Math.max(...ROOMS.map((r) => r.guests));
const iso = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
const addDays = (v: string, n: number) => {
  const d = new Date(`${v}T12:00:00`);
  d.setDate(d.getDate() + n);
  return iso(d);
};

/** WD's enquiry drawer, as a booking panel: opens from the header "Book" box, the side tab or any CTA. */
export default function BBooking() {
  const pathname = usePathname();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => setToday(iso(new Date())), []);

  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(BOOK_EVENT, onOpen);
    return () => window.removeEventListener(BOOK_EVENT, onOpen);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    const outside = document.querySelectorAll<HTMLElement>(
      "main, footer, header, [data-b-tab]",
    );
    if (!open) {
      outside.forEach((el) => (el.inert = false));
      lenis?.start();
      return;
    }
    lenis?.stop();
    outside.forEach((el) => (el.inert = true));
    const raf = requestAnimationFrame(() =>
      panel.current?.querySelector<HTMLElement>("input")?.focus(),
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      // also on unmount (Back to option A with the drawer open): the compare switch lives on in the root layout
      outside.forEach((el) => (el.inert = false));
    };
  }, [open]);

  // give focus back to whatever opened the drawer; if that was the menu's button (now closed and inert),
  // fall back to the header's Book box so focus never drops to the page body
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      const o = opener.current as HTMLElement | null;
      const usable =
        o && o.isConnected && !o.closest("[inert]") && o !== document.body;
      (usable
        ? o
        : document.querySelector<HTMLElement>("[data-b-book-box]")
      )?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams({ adults: String(guests) });
    if (checkin) p.set("checkin", checkin);
    if (checkout) p.set("checkout", checkout);
    window.location.href = `${BOOK_URL}?${p.toString()}`;
  };

  return (
    <>
      <button type="button" className={s.tab} onClick={openBooking} data-b-tab>
        <span>Book your stay</span>
        <Icon name="plus" size={14} />
      </button>

      <div className={`${s.root} ${open ? s.open : ""}`} inert={!open}>
        <div
          className={s.scrim}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div className={s.photo} aria-hidden="true">
          <img
            src={asset("/media/roof/pool-sunset.avif")}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div
          ref={panel}
          className={s.panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id}-t`}
          data-lenis-prevent
        >
          <div className={s.top}>
            <p className="b-kicker">Reservations</p>
            <button
              type="button"
              className={s.close}
              onClick={() => setOpen(false)}
              aria-label="Close booking"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <h2 id={`${id}-t`} className={`b-title b-title--md ${s.title}`}>
            Plan your stay
          </h2>
          <p className={`b-hand ${s.hand}`}>Nine rooms in the old town</p>

          <form className={s.form} onSubmit={submit}>
            <label className={s.field}>
              <span className="b-kicker">Check in</span>
              <input
                type="date"
                value={checkin}
                min={today}
                onChange={(e) => {
                  const v = e.target.value;
                  setCheckin(v);
                  if (v && (!checkout || checkout <= v))
                    setCheckout(addDays(v, 2));
                }}
              />
            </label>
            <label className={s.field}>
              <span className="b-kicker">Check out</span>
              <input
                type="date"
                value={checkout}
                min={checkin ? addDays(checkin, 1) : today}
                onChange={(e) => setCheckout(e.target.value)}
              />
            </label>
            <label className={`${s.field} ${s.wide}`}>
              <span className="b-kicker">Guests</span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map(
                  (n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ),
                )}
              </select>
              <Icon name="chevron" size={16} className={s.chev} />
            </label>
            <button type="submit" className={`b-btn b-btn--ink ${s.submit}`}>
              Check availability <Icon name="arrow" size={16} />
            </button>
          </form>

          <div className={s.talk}>
            <p className={`b-hand ${s.talkTitle}`}>Rather talk to someone?</p>
            <div className={s.tiles}>
              <a
                className={s.tile}
                href={HOTEL.reservations.wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={18} />
                <span>
                  <span className="b-kicker">WhatsApp</span>
                  Reservations
                </span>
              </a>
              <a className={s.tile} href={`tel:${HOTEL.reservations.tel}`}>
                <Icon name="phone" size={18} />
                <span>
                  <span className="b-kicker">Call</span>
                  {HOTEL.reservations.label}
                </span>
              </a>
              <a
                className={`${s.tile} ${s.wide}`}
                href={`mailto:${HOTEL.email}`}
              >
                <Icon name="mail" size={18} />
                <span>
                  <span className="b-kicker">Email</span>
                  {HOTEL.email}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
