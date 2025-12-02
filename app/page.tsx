import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/services";
import PopularMenu from "@/components/popularMenu";
import Reviews from "@/components/reviews";
import OurApp from "@/components/OurApp";
import FindUs from "@/components/findUs";

export const metadata: Metadata = { title: "Food Lover" };

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PopularMenu />
      <Reviews />
      <OurApp />
      <FindUs />
    </>
  );
}
