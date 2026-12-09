import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROOMS } from "@/lib/data";
import BRoomHero from "@/components/b/BRoomHero";
import BRoomIntro from "@/components/b/BRoomIntro";
import BRoomGallery from "@/components/b/BRoomGallery";
import BRoomIncluded from "@/components/b/BRoomIncluded";
import BRoomOthers from "@/components/b/BRoomOthers";
import BCta from "@/components/b/BCta";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: `${room.name} ${room.kind} · Option B`,
    description: `${room.name} ${room.kind} at LAIVA San José. ${room.line}`,
    alternates: { canonical: `/rooms/${room.slug}/` },
  };
}

export default async function RoomPageB({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!ROOMS.some((r) => r.slug === slug)) notFound();
  // sections take the slug and look the room up themselves (see the note in the option A room page)
  return (
    <>
      <BRoomHero slug={slug} />
      <BRoomIntro slug={slug} />
      <BRoomGallery slug={slug} />
      <BRoomIncluded />
      <BRoomOthers slug={slug} />
      <BCta title="Your room is waiting" image={asset("/media/roof/night-pool-111.avif")} />
    </>
  );
}
