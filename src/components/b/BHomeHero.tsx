"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import BFogHero from "./BFogHero";
import { FILM_EVENT } from "./bus";
import s from "./BHomeHero.module.css";

export default function BHomeHero() {
  const bg = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [film, setFilm] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const v = bg.current;
    if (!v || prefersReducedMotion()) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  // the footer tile opens the film: directly on this page, or through /b/#film from a room page
  useEffect(() => {
    const onFilm = () => setFilm(true);
    window.addEventListener(FILM_EVENT, onFilm);
    if (window.location.hash === "#film") {
      setFilm(true);
      history.replaceState(null, "", window.location.pathname);
    }
    return () => window.removeEventListener(FILM_EVENT, onFilm);
  }, []);

  const toggle = () => {
    const v = bg.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  // full-screen film: background loop pauses, focus moves in and comes back on close
  useEffect(() => {
    if (!film) return;
    const v = bg.current;
    // focus goes back to whatever opened the film (hero button or footer tile), without moving the page
    const watch = openBtn.current;
    const back = (document.activeElement as HTMLElement | null) ?? watch;
    const lenis = getLenis();
    lenis?.stop();
    const wasPlaying = v && !v.paused;
    v?.pause();
    const outside = document.querySelectorAll<HTMLElement>("main > :not([data-film]), footer, header, [data-b-tab]");
    outside.forEach((el) => (el.inert = true));
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFilm(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      outside.forEach((el) => (el.inert = false));
      lenis?.start();
      if (wasPlaying) v?.play().catch(() => {});
      (back && back !== document.body ? back : watch)?.focus({ preventScroll: true });
    };
  }, [film]);

  return (
    <>
      <BFogHero
        id="top"
        title="LAIVA San José, a boutique hotel in the historic centre of San José del Cabo"
        giant="San José"
        media={
          <video
            ref={bg}
            src={asset("/media/film.mp4")}
            poster={asset("/media/film-poster.jpg")}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        }
        left={<p className={`b-hand ${s.caption}`}>Architecture for the senses, in the heart of the old town</p>}
        right={
          <>
            <button ref={openBtn} type="button" className={s.watch} onClick={() => setFilm(true)}>
              Watch the film <Icon name="play" size={12} />
            </button>
            <button
              type="button"
              className={s.pause}
              onClick={toggle}
              aria-label={playing ? "Pause the background film" : "Play the background film"}
            >
              <Icon name={playing ? "pause" : "play"} size={14} />
            </button>
          </>
        }
      />

      {film && (
        <div className={s.modal} role="dialog" aria-modal="true" aria-label="LAIVA San José film" data-film>
          <video className={s.full} src={asset("/media/film.mp4")} poster={asset("/media/film-poster.jpg")} controls autoPlay playsInline />
          <button ref={closeBtn} type="button" className={s.close} onClick={() => setFilm(false)} aria-label="Close the film">
            <Icon name="close" size={18} />
          </button>
        </div>
      )}
    </>
  );
}
