import Link from "next/link";
import type { Room } from "@/lib/data";
import s from "./BRoomCard.module.css";

/** WD camp card: the photograph with the name centred on top and the facts along the bottom. */
export default function BRoomCard({ room, className = "" }: { room: Room; className?: string }) {
  return (
    <Link href={`/b/rooms/${room.slug}/`} className={`${s.card} ${className}`} data-room-card>
      <img src={room.images[0]} alt="" loading="lazy" decoding="async" />
      <span className={s.shade} aria-hidden="true" />
      <span className={s.top}>
        <span className={`b-title ${s.title}`}>{room.name}</span>
        <span className={s.line}>{room.line}</span>
      </span>
      <span className={`b-kicker ${s.spec}`}>
        {room.kind} · {room.bedrooms} bedroom · {room.bathrooms} bath · up to {room.guests} guests
      </span>
    </Link>
  );
}
