import { asset } from "@/lib/asset";
import { getRoom } from "@/lib/data";
import s from "./BRoomGallery.module.css";

const HOUSE = [
  { src: asset("/media/arch/patio-olive.avif"), alt: "The central patio" },
  { src: asset("/media/roof/pool-sun.avif"), alt: "The rooftop pool" },
  { src: asset("/media/arch/circle-vertical.avif"), alt: "Stairs and a circular opening in rose plaster" },
];

/**
 * WD camp page "full-bleed, then pairs". The hero already shows the room's first photograph, so the
 * gallery starts from the second one; rooms with fewer photographs borrow pictures of the house so
 * the pairs stay even.
 */
export default function BRoomGallery({ slug }: { slug: string }) {
  const { room } = getRoom(slug);
  const own = room.images.slice(1).map((src, i) => ({ src, alt: `${room.name} ${room.kind}, view ${i + 2}` }));
  const [wide, ...rest] = own;
  const borrow = rest.length === 0 ? 2 : rest.length % 2;
  const pairs = [...rest, ...HOUSE.slice(0, borrow)];

  return (
    <section className={s.section} aria-label={`${room.name} in pictures`}>
      {wide && (
        <figure className={s.wide}>
          <img src={wide.src} alt={wide.alt} loading="lazy" decoding="async" data-parallax="0.1" />
        </figure>
      )}
      <ul className={`${s.pairs} ${wide ? "" : s.flush}`} data-stagger="0.1">
        {pairs.map((p) => (
          <li key={p.src} className={s.item} data-child>
            <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      {borrow > 0 && <p className={`b-hand ${s.note}`}>And the rest of the house, yours for the stay</p>}
    </section>
  );
}
