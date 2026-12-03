import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import EventDetail from "@/components/EventDetail";
import EventComment from "@/components/EventCommentSection";
import { NightclubEventType, CommentType } from "@/types/types";
import { notFound } from "next/navigation";
import { getEvents, getComments } from "@/fetch/fetches";

export default async function SlugEvent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const events: NightclubEventType[] = await getEvents.json();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const allComments: CommentType[] = await getComments.json();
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
