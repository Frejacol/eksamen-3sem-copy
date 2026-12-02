import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

interface NightclubEvent {
  id: number;
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
  location: string;
  doorsOpen: string;
  category: string;
  ageLimit: string;
  price: string;
  lineup: string[];
  schedule: ScheduleItem[];

  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  heroAsset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

type EventDetailProps = {
  event: NightclubEvent;
};

const EventDetail = ({ event }: EventDetailProps) => {
  return (
    <section className="mt-5 mb-20 md:mt-30 md:mb-20">
      <Image
        src={`https://night-club-api-eksamen.onrender.com${event.heroAsset.url}`}
        alt={event.heroAsset.alt}
        width={event.heroAsset.width}
        height={event.heroAsset.height}
        className="col-[full]! w-full h-auto md:h-[50vh] object-cover"
      />
      <div className="flex flex-col md:flex-row mt-10 gap-6 ">
        <div className="relative text-accent w-full md:w-1/3 flex flex-col gap-4 border border-accent p-10 ">
          <figure className="absolute top-0 left-0 w-15 h-15 before:content-[''] before:absolute before:inset-0 before:bg-active-nav" />
          <h3>
            Date ·{" "}
            {new Date(event.date).toLocaleDateString("en-GB", {
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            <span className="text-primary-text">
              | Doors open ·{" "}
              {new Date(event.doorsOpen).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </h3>
          <h3>
            Location ·{" "}
            <span className="text-primary-text">{event.location}</span>{" "}
          </h3>
          <h3>
            Category ·{" "}
            <span className="text-primary-text">{event.category}</span>
          </h3>

          <div>
            <h3>Schedule:</h3>
            <span className="text-primary-text">
              {event.schedule.map((item) => (
                <div key={item.time} className="flex gap-2">
                  <p>{item.time}</p>·<p>{item.label}</p>
                </div>
              ))}
            </span>
          </div>

          <div>
            <h3>Lineup:</h3>
            <span className="text-primary-text">
              {event.lineup.map((artist) => (
                <p key={artist}>{artist}</p>
              ))}
            </span>
          </div>

          <div>
            {" "}
            <h3>
              Price: <span className="text-primary-text">{event.price}</span>
            </h3>
            <h3>
              Age Limit:{" "}
              <span className="text-primary-text">{event.ageLimit}</span>
            </h3>
          </div>

          <Button
            asChild
            variant="formButton"
            size="formButton"
            className="place-self-center"
          >
            <Link href={`/book-table?eventId=${event.id}`}>BOOK NOW</Link>
          </Button>
          <figure className="absolute bottom-0 right-0 w-15 h-15 after:content-[''] after:absolute after:inset-0 after:bg-active-nav" />
        </div>

        <div className="text-primary-text w-full md:w-2/3">
          <h3 className="text-accent text-4xl font-medium">ABOUT THE EVENT</h3>
          <p className="mt-5 text-size-s">{event.content}</p>
        </div>
      </div>
    </section>
  );
};

export default EventDetail;
