import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import EventDetail from "@/components/EventDetail";
import EventComment from "@/components/EventCommentSection";
import { NightclubEventType, CommentType } from "@/types/types";
import { notFound } from "next/navigation";

export default async function SlugEvent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const response = await fetch(
    "https://night-club-api-eksamen.onrender.com/events",
  );

  const events: NightclubEventType[] = await response.json();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const commentsResponse = await fetch(
    "https://night-club-api-eksamen.onrender.com/comments",
  );
  const allComments: CommentType[] = await commentsResponse.json();
  const comments = allComments.filter((c) => c.eventId === event.id);

  return (
    <>
      <NavBar />
      <SubpageHero title={event.title} />
      <section className="bg-[url(/bg/pattern_bg.jpg)]">
        <EventDetail event={event} />
        <EventComment eventId={event.id} comments={comments} />
      </section>
    </>
  );
}
