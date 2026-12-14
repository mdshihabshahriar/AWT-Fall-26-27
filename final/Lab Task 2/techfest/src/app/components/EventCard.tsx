
import Link from "next/link";
import type { TechFestEvent } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: TechFestEvent;
};

const EventCard = ({ event }: EventCardProps) => {
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="mb-4 flex items-center justify-between">
        <CategoryBadge category={event.category} />
        <span className="text-sm font-medium text-slate-500">
          {event.date}
        </span>
      </div>

      <h3 className="mb-3 text-xl font-bold text-slate-900">
        {event.title}
      </h3>

      <p className="mb-5 text-sm text-slate-600">
        <span className="font-semibold">Venue:</span> {event.venue}
      </p>

      <div className="mb-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <div className="mt-auto">
        {isFull ? (
          <button
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-3 font-semibold text-gray-600"
          >
            Sold Out
          </button>
        ) : (
          <Link
            href={`/techfest/register?event=${event.id}`}
            className="block w-full rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
          >
            Book Now
          </Link>
        )}
      </div>

    </div>
  );
};

export default EventCard;
