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
import { NightclubEventType } from "@/types/types";
import { Suspense } from "react";
import FallbackAnimation from "@/components/FallbackAnimation";

export default async function Events({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const response = await fetch(
    `https://night-club-api-eksamen.onrender.com/events?_page=${currentPage}&_limit=3`,
  );
  const events: NightclubEventType[] = await response.json();

  //AI hjalp os med at finde frem til at response.header, så vi kunne arbejde med antallet af events//
  const totalEvents = Number(response.headers.get("x-total-count"));
  const totalPages = Math.ceil(totalEvents / 3);

  return (
    <>
      <NavBar />
      <SubpageHero title="EVENTS" />
      <Suspense fallback={<FallbackAnimation />}>
        <section className="bg-background bg-[url(/bg/pattern_bg.jpg)] md:pt-30 pb-20">
          {events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              imageRight={index % 2 === 1}
            />
          ))}

          <Pagination className="mt-20">
            <PaginationContent className="text-secondary-text">
              <PaginationItem>
                <PaginationPrevious
                  href={`?page=${Math.max(1, currentPage - 1)}`}
                  className={`${currentPage === 1 ? "hidden" : ""}`}
                />
              </PaginationItem>
              <div className="flex place-content-between gap-5">
                <PaginationItem>
                  <PaginationLink href="?page=1" isActive={currentPage === 1}>
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="?page=2" isActive={currentPage === 2}>
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="?page=3" isActive={currentPage === 3}>
                    3
                  </PaginationLink>
                </PaginationItem>
              </div>
              <PaginationItem></PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href={`?page=${Math.min(totalPages, currentPage + 1)}`}
                  className={`${currentPage === totalPages ? "hidden" : ""}`}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </section>
      </Suspense>
    </>
  );
}
