"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BOOK_URL, ROOMS } from "@/lib/data";
import { getLenis } from "@/lib/lenis";
import Icon from "./Icon";
import s from "./BookingBar.module.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DOW = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt = (d: Date | null) =>
  d
    ? `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()].slice(0, 3)}`
    : null;
const same = (a: Date | null, b: Date | null) =>
  !!a && !!b && a.getTime() === b.getTime();

const MAX_GUESTS = Math.max(...ROOMS.map((r) => r.guests));

function monthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // monday first
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7) cells.push(null);
  return cells;
}

export default function BookingBar({
  variant = "hero",
}: {
  variant?: "hero" | "inline";
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [checkin, setCheckin] = useState<Date | null>(null);
  const [checkout, setCheckout] = useState<Date | null>(null);
  const [hoverDay, setHoverDay] = useState<Date | null>(null);
  const [guests, setGuests] = useState(2);
  const [open, setOpen] = useState<null | "dates" | "guests">(null);
  const [view, setView] = useState(() => ({
    y: today.getFullYear(),
    m: today.getMonth(),
  }));
  const [hint, setHint] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const datesBtn = useRef<HTMLButtonElement>(null);
  const guestsBtn = useRef<HTMLButtonElement>(null);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // on phones the popover is a bottom sheet. It is rendered into <body>: inside the hero (or a revealed
  // block) a transform would turn position:fixed into "fixed to that block", inset and fading with it
  const [sheet, setSheet] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const sync = () => setSheet(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  // the page behind a sheet stays still while the sheet scrolls
  useEffect(() => {
    if (!sheet || !open) return;
    const lenis = getLenis();
    lenis?.stop();
    return () => lenis?.start();
  }, [sheet, open]);

  // move focus into a popover when it opens, so keyboard and screen-reader users land inside it
  useEffect(() => {
    if (open) pop.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      const t = e.target as Node;
      if (root.current?.contains(t) || pop.current?.contains(t)) return;
      setOpen(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !openRef.current) return;
      const back =
        openRef.current === "guests" ? guestsBtn.current : datesBtn.current;
      setOpen(null);
      back?.focus();
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  const inSheet = (node: React.ReactNode) =>
    sheet && node
      ? createPortal(
          <>
            <div className={s.scrim} aria-hidden="true" />
            {node}
          </>,
          document.body,
        )
      : node;

  const pick = (d: Date) => {
    if (!checkin || (checkin && checkout) || d <= checkin) {
      setCheckin(d);
      setCheckout(null);
    } else {
      setCheckout(d);
      setTimeout(() => setOpen("guests"), 260);
    }
    setHint(false);
  };

  const shift = (n: number) =>
    setView((v) => {
      const d = new Date(v.y, v.m + n, 1);
      if (d < new Date(today.getFullYear(), today.getMonth(), 1)) return v;
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const submit = () => {
    if (!checkin || !checkout) {
      setHint(true);
      setOpen("dates");
      return;
    }
    const p = new URLSearchParams({
      checkin: iso(checkin),
      checkout: iso(checkout),
      adults: String(guests),
    });
    window.location.href = `${BOOK_URL}?${p.toString()}`;
  };

  const nights =
    checkin && checkout
      ? Math.round((checkout.getTime() - checkin.getTime()) / 86400000)
      : 0;
  const rangeEnd =
    checkout || (checkin && hoverDay && hoverDay > checkin ? hoverDay : null);

  const renderMonth = (offset: number) => {
    const d = new Date(view.y, view.m + offset, 1);
    const cells = monthMatrix(d.getFullYear(), d.getMonth());
    return (
      <div className={s.month} key={offset}>
        <p className={s.monthTitle}>
          {MONTHS[d.getMonth()]} <span>{d.getFullYear()}</span>
        </p>
        <div className={s.dow}>
          {DOW.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className={s.days}>
          {cells.map((c, i) => {
            if (!c) return <span key={i} />;
            const past = c < today;
            const isStart = same(c, checkin);
            const isEnd = same(c, rangeEnd);
            const inRange = checkin && rangeEnd && c > checkin && c < rangeEnd;
            return (
              <button
                key={i}
                type="button"
                disabled={past}
                className={[
                  s.day,
                  isStart && s.start,
                  isEnd && s.end,
                  inRange && s.inRange,
                  same(c, today) && s.today,
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => pick(c)}
                onMouseEnter={() => setHoverDay(c)}
                aria-label={c.toDateString()}
                aria-pressed={isStart || isEnd}
              >
                {c.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={root}
      className={`${s.bar} ${variant === "inline" ? s.inline : ""}`}
      data-booking
    >
      <div className={s.fields}>
        <button
          type="button"
          ref={datesBtn}
          className={`${s.field} ${open === "dates" && !checkin ? s.active : ""}`}
          onClick={() => setOpen(open === "dates" ? null : "dates")}
          aria-expanded={open === "dates"}
          aria-haspopup="dialog"
        >
          <span className={s.label}>Check in</span>
          <span className={`${s.value} ${!checkin ? s.placeholder : ""}`}>
            {fmt(checkin) || "Add date"}
          </span>
        </button>
        <span className={s.sep} aria-hidden="true" />
        <button
          type="button"
          className={`${s.field} ${open === "dates" && checkin && !checkout ? s.active : ""}`}
          onClick={() => setOpen("dates")}
          aria-expanded={open === "dates"}
          aria-haspopup="dialog"
        >
          <span className={s.label}>Check out</span>
          <span className={`${s.value} ${!checkout ? s.placeholder : ""}`}>
            {fmt(checkout) || "Add date"}
          </span>
        </button>
        <span className={s.sep} aria-hidden="true" />
        <button
          type="button"
          ref={guestsBtn}
          className={`${s.field} ${open === "guests" ? s.active : ""}`}
          onClick={() => setOpen(open === "guests" ? null : "guests")}
          aria-expanded={open === "guests"}
          aria-haspopup="dialog"
        >
          <span className={s.label}>Guests</span>
          <span className={s.value}>
            {guests} {guests === 1 ? "guest" : "guests"}
          </span>
        </button>
        <button type="button" className={`btn ${s.submit}`} onClick={submit}>
          <span className={s.long}>Check availability</span>
          <span className={s.short}>Search</span>
          <Icon name="arrow" className="btn-arrow" />
        </button>
      </div>

      {inSheet(
        open === "dates" && (
          <div
            ref={pop}
            tabIndex={-1}
            className={`${s.pop} ${s.popDates}`}
            data-lenis-prevent
            role="dialog"
            aria-label="Select dates"
          >
            <div className={s.popHead}>
              <p className="t-label">
                {hint && !checkin
                  ? "Choose your arrival"
                  : !checkin
                    ? "Arrival"
                    : !checkout
                      ? "Departure"
                      : `${nights} night${nights > 1 ? "s" : ""}`}
              </p>
              <div className={s.nav}>
                <button
                  type="button"
                  onClick={() => shift(-1)}
                  aria-label="Previous month"
                >
                  <Icon name="arrow" size={18} className={s.flip} />
                </button>
                <button
                  type="button"
                  onClick={() => shift(1)}
                  aria-label="Next month"
                >
                  <Icon name="arrow" size={18} />
                </button>
              </div>
            </div>
            <div className={s.months} onMouseLeave={() => setHoverDay(null)}>
              {renderMonth(0)}
              {renderMonth(1)}
            </div>
            <div className={s.popFoot}>
              <button
                type="button"
                className={s.clear}
                onClick={() => {
                  setCheckin(null);
                  setCheckout(null);
                }}
              >
                Clear dates
              </button>
              <span className="t-hand">Booked directly with the hotel</span>
            </div>
          </div>
        ),
      )}

      {inSheet(
        open === "guests" && (
          <div
            ref={pop}
            tabIndex={-1}
            className={`${s.pop} ${s.popGuests}`}
            data-lenis-prevent
            role="dialog"
            aria-label="Guests"
          >
            <div className={s.guestRow}>
              <div>
                <p className={s.guestTitle}>Guests</p>
                <p className="t-small muted">
                  Rooms for 2 · Olivo Suite up to 4
                </p>
              </div>
              <div className={s.stepper}>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Fewer guests"
                  disabled={guests <= 1}
                >
                  −
                </button>
                <span aria-live="polite">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                  aria-label="More guests"
                  disabled={guests >= MAX_GUESTS}
                >
                  +
                </button>
              </div>
            </div>
            <button
              type="button"
              className={`btn btn--oct oct ${s.done}`}
              onClick={() => {
                setOpen(null);
                guestsBtn.current?.focus();
              }}
            >
              Done
            </button>
          </div>
        ),
      )}
    </div>
  );
}
