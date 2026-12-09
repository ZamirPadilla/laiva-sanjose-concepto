import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROOMS } from "@/lib/data";
import RoomHero from "@/components/room/RoomHero";
import RoomStory from "@/components/room/RoomStory";
import RoomGallery from "@/components/room/RoomGallery";
import RoomIncluded from "@/components/room/RoomIncluded";
import RoomOthers from "@/components/room/RoomOthers";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: `${room.name} ${room.kind}`,
    description: `${room.name} ${room.kind} at LAIVA San José. ${room.line} ${room.bedrooms} bedroom, ${room.bathrooms} bathroom, up to ${room.guests} guests, in the historic centre of San José del Cabo.`,
    alternates: { canonical: `/rooms/${room.slug}/` },
    // set in full: a page-level openGraph replaces the layout's instead of merging with it
    openGraph: {
      type: "website",
      siteName: "LAIVA San José by Tasman",
      locale: "en_US",
      url: `/rooms/${room.slug}/`,
      images: [{ url: `/og/${room.slug}.jpg`, width: 1200, height: 630, alt: `${room.name} ${room.kind} at LAIVA San José` }],
    },
  };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!ROOMS.some((r) => r.slug === slug)) notFound();

  // Each section receives only the slug and looks the room up itself.
  // Passing the same `room` object to client and server components makes
  // React's dev-mode Flight serializer hang (prod is unaffected).
  return (
    <>
      <RoomHero slug={slug} />
      <RoomStory slug={slug} />
      <RoomGallery slug={slug} />
      <RoomIncluded />
      <RoomOthers slug={slug} />
    </>
  );
}
