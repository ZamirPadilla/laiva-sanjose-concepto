import Link from "next/link";
import { ROOMS, getRoom } from "@/lib/data";
import Icon from "../Icon";
import BRoomCard from "./BRoomCard";
import s from "./BRoomOthers.module.css";

export default function BRoomOthers({ slug }: { slug: string }) {
  const { index } = getRoom(slug);
  const rooms = [1, 2, 3].map((k) => ROOMS[(index + k) % ROOMS.length]);
  return (
    <section className={s.section} aria-labelledby="b-others">
      <header className={s.head}>
        <h2 id="b-others" className="b-title" data-reveal="lines">
          More rooms
        </h2>
        <Link href="/b/#rooms" className="b-link">
          All nine rooms <Icon name="arrow" size={15} />
        </Link>
      </header>
      <ul className={s.grid} data-stagger="0.1">
        {rooms.map((r) => (
          <li key={r.slug} data-child>
            <BRoomCard room={r} />
          </li>
        ))}
      </ul>
    </section>
  );
}
