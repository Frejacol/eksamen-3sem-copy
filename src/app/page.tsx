import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import WelcomeSection from "@/components/WelcomeSection";
import GallerySection from "@/components/GallerySection";
import FeaturedEventsSection from "@/components/FeaturedEventsSection";
import { Suspense } from "react";
import FallbackAnimation from "@/components/FallbackAnimation";
import NewsLetter from "@/components/NewsLetter";
import LatestVideo from "@/components/LatestVideo";
import NightClubTracks from "@/components/NightClubTracks";

export default function Home() {
  return (
    <>
      <Suspense fallback={<FallbackAnimation />}>
        <Hero />
        <NavBar />
        <WelcomeSection />
        <FeaturedEventsSection />
        <GallerySection />
        <NightClubTracks />
        <LatestVideo />
        <NewsLetter />
        <h1>test</h1>
      </Suspense>
    </>
  );
}
