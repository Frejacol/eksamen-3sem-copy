import NavBar from "@/components/NavBar";
import SubpageHero from "@/components/SubpageHero";
import BookingForm from "@/components/BookingForm";
import { NightclubEventType } from "@/types/types";
import { ReservationType } from "@/types/types";
import { getEvents } from "@/fetch/fetches";

export default async function BookTable({
  searchParams,
}: {
  searchParams: Promise<{ eventId?: string; table?: string }>;
}) {
  const { eventId, table } = await searchParams;

  const events: NightclubEventType[] = await getEvents.json();
  const getBookings = await fetch(
    `https://night-club-api-eksamen.onrender.com/reservations?eventId=${eventId}`,
    {
      method: "GET",
    },
  );

  let bookings: ReservationType[] = [];

  if (eventId) {
    bookings = await getBookings.json();
  }
  const bookedTables = bookings.map((booking) => booking.table);

  const hasEvent = Boolean(eventId);

  return (
    <section className="bg-background pb-10">
      <NavBar />
      <SubpageHero title="BOOK TABLE" />
      <BookingForm
        hasEvent={hasEvent}
        events={events}
        bookedTables={bookedTables}
        eventId={eventId}
        table={table}
      />
    </section>
  );
}
