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
import ApiErrorBanner from "@/components/ApiErrorBanner";
import { getEvents, getGallery } from "@/fetch/fetches";

export default async function Home() {
  const { error: eventsError } = await getEvents();
  const { error: galleryError } = await getGallery();

  const error = eventsError || galleryError;

  return (
    <>
      {error && <ApiErrorBanner />}
      <Suspense fallback={<FallbackAnimation />}>
        <Hero />
        <NavBar />
        <WelcomeSection />
        <FeaturedEventsSection />
        <GallerySection />
        <NightClubTracks />
        <LatestVideo />
        <NewsLetter />
      </Suspense>
    </>
  );
}
