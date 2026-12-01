import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import EventDetail from "@/components/EventDetail";
import { NightclubEventType } from "@/types/types";
import { notFound } from "next/navigation";

export default async function SlugEvent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const response = await fetch("https://night-club-api-eksamen.onrender.com/events");

  const events: NightclubEventType[] = await response.json();
  const event = events.find((e) => e.slug === slug);

  // Taget fra AI da Vercel fejlede og vi ikke finde løsningen uden.
  if (!event) {
    notFound();
  }

  return (
    <>
      <NavBar />
      <SubpageHero title={event.title} />
      <section className="bg-[url(/bg/pattern_bg.jpg)]">
        <EventDetail event={event} />
      </section>
    </>
  );
}
