import type { Metadata } from "next";
import BHomeHero from "@/components/b/BHomeHero";
import BStatement from "@/components/b/BStatement";
import BHouse from "@/components/b/BHouse";
import BRooms from "@/components/b/BRooms";
import BQuote from "@/components/b/BQuote";
import BRooftop from "@/components/b/BRooftop";
import BDining from "@/components/b/BDining";
import BExperiences from "@/components/b/BExperiences";
import BArrival from "@/components/b/BArrival";
import BEvents from "@/components/b/BEvents";
import BCta from "@/components/b/BCta";

export const metadata: Metadata = {
  title: { absolute: "LAIVA San José · Boutique hotel in the heart of San José del Cabo · Option B" },
  alternates: { canonical: "/" },
};

export default function HomeB() {
  return (
    <>
      <BHomeHero />
      <BStatement />
      <BHouse />
      <BRooms />
      <BQuote />
      <BRooftop />
      <BDining />
      <BExperiences />
      <BArrival />
      <BEvents />
      <BCta />
    </>
  );
}
