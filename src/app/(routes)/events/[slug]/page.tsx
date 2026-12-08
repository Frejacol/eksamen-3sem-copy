import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import EventDetail from "@/components/EventDetail";
import EventComment from "@/components/EventCommentSection";
import { NightclubEventType, CommentType } from "@/types/types";
import { notFound } from "next/navigation";
import { getEvents, getComments } from "@/fetch/fetches";
import ApiErrorBanner from "@/components/ApiErrorBanner";

export default async function SlugEvent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const { events, error: eventsError } = await getEvents();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const { comments, error: commentsError } = await getComments();
  const eventComments = comments.filter((c) => c.eventId === event.id);

  return (
    <>
      {commentsError && <ApiErrorBanner />}
      <NavBar />
      <SubpageHero title={event.title} />
      <section className="bg-[url(/bg/pattern_bg.jpg)]">
        <EventDetail event={event} />
        <EventComment eventId={event.id} comments={eventComments} />
      </section>
    </>
  );
}
