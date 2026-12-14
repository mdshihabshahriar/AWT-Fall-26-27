
import Hero from "../components/Hero";
import EventCard from "../components/EventCard";
import { events } from "../data";
import Link from "next/link";

const HomePage = () => {
  const featuredEvents = events.slice(0, 3);

  const stats = [
    { title: "Total Events", value: events.length },
    { title: "Categories", value: 3 },
    {
      title: "Total Seats",
      value: events.reduce((total, event) => total + event.seats, 0),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      <Hero />

      {/* Statistics */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-md"
            >
              <h3 className="text-3xl font-bold text-blue-600">
                {stat.value}
              </h3>

              <p className="mt-2 font-medium text-slate-600">
                {stat.title}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Featured Events */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Featured Events
            </h2>

            <p className="mt-2 text-slate-600">
              Explore our exciting upcoming events.
            </p>
          </div>

          <Link
            href="/techfest/events"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            View All Events
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

      </section>

    </div>
  );
};

export default HomePage;
