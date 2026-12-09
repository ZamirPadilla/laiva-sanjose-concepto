import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Gallery from "@/components/home/Gallery";
import Rooms from "@/components/home/Rooms";
import Amenities from "@/components/home/Amenities";
import Dining from "@/components/home/Dining";
import Marquee from "@/components/home/Marquee";
import Experiences from "@/components/home/Experiences";
import ArtWalk from "@/components/home/ArtWalk";
import Events from "@/components/home/Events";
import Reviews from "@/components/home/Reviews";
import Collection from "@/components/home/Collection";
import Journal from "@/components/home/Journal";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Gallery />
      <Rooms />
      <Amenities />
      <Dining />
      <Marquee />
      <Experiences />
      <ArtWalk />
      <Events />
      <Reviews />
      <Collection />
      <Journal />
    </>
  );
}
