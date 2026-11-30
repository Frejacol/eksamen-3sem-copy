import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import EventCard from "@/components/EventCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface NightclubEvent {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  description: string;
  location: string;
  isFeatured: boolean;
  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

const eventsPrPage = 3;

export default async function Events({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const response = await fetch(
    "https://night-club-api-eksamen.onrender.com/events",
  );
  const events: NightclubEvent[] = await response.json();

  const totalPages = Math.ceil(events.length / eventsPrPage);
  const start = (currentPage - 1) * eventsPrPage;
  const eventsShown = events.slice(start, start + eventsPrPage);

  return (
    <>
      <NavBar />
      <SubpageHero title="EVENTS" />
      <section className="bg-background bg-[url(/bg/pattern_bg.jpg)] md:pt-30 pb-20">
        {eventsShown.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            imageRight={index % 2 === 1}
          />
        ))}

        <Pagination className="mt-20">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href={`?page=${Math.max(1, currentPage - 1)}`}
              />
            </PaginationItem>
            
            {/* Løsningen er under er AI genereret. Vi har brugt den for at pagination virker, men hvis tiden selv er der, vil vi gerne løse den selv ofc */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href={`?page=${p}`}
                  isActive={p === currentPage}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href={`?page=${Math.min(totalPages, currentPage + 1)}`}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>
    </>
  );
}
