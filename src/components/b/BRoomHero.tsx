"use client";
import Link from "next/link";
import { getRoom } from "@/lib/data";
import { openBooking } from "./bus";
import BFogHero from "./BFogHero";
import s from "./BRoomHero.module.css";

export default function BRoomHero({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  return (
    <BFogHero
      title={`${room.name} ${room.kind}`}
      giant={room.name}
      media={<img src={room.images[0]} alt="" fetchPriority="high" decoding="async" />}
      top={
        <nav aria-label="Breadcrumb" className={s.crumbs}>
          <Link href="/b/">LAIVA</Link>
          <span aria-hidden="true">/</span>
          <Link href="/b/#rooms">Rooms</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{room.name}</span>
        </nav>
      }
      left={
        <p className={`b-hand ${s.caption}`}>
          {room.plant}, <i>{room.latin}</i>
        </p>
      }
      right={
        <button type="button" className={`b-btn b-btn--glass ${s.book}`} onClick={openBooking}>
          Book the {room.name}
        </button>
      }
    />
  );
}
