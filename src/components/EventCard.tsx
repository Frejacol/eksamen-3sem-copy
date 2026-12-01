import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

interface NightclubEvent {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  location: string;
  description: string;
  isFeatured: boolean;
  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

type EventCardProps = {
  event: NightclubEvent;
  imageRight?: boolean;
};

const EventCard = ({ event, imageRight = false }: EventCardProps) => {
  return (
    <section className="flex flex-col md:flex-row bg-background">
      <div
        className={`col-[full]! md:row-start-1 md:w-1/2 ${
          imageRight ? "md:justify-self-end" : "md:justify-self-start"
        }`}
      >
        <Image
          src={`https://night-club-api-eksamen.onrender.com${event.asset.url}`}
          alt={event.asset.alt}
          width={event.asset.width}
          height={event.asset.height}
          className="w-full h-full object-cover"
        />
      </div>

      <div
        className={`py-8 md:py-0 md:row-start-1 md:w-[calc(50%-2rem)] md:mt-10 flex flex-col gap-2 ${
          imageRight ? "md:justify-self-start" : "md:justify-self-end"
        }`}
      >
        <h3 className="text-secondary-text text-size-m font-medium">
          {event.title}
        </h3>
        <h4 className=" flex gap-2 font-medium">
          <span className="text-accent">
            {new Date(event.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
            })}
            <span className="p-1">·</span>
            {new Date(event.date).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
          <span className="text-primary-text">│</span>
          <span className="text-secondary-text">{event.location}</span>
        </h4>
        <p className="text-primary-text">{event.description}</p>
        <Button
          asChild
          variant="formButton"
          size="formButton"
          className="mt-10 md:mt-30 place-self-center md:place-self-end"
        >
          <Link href={`/events/${event.slug}`}>READ MORE</Link>
        </Button>
      </div>
    </section>
  );
};

export default EventCard;
