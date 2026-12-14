"use client";

import { useState } from "react";
import EventCard from "../../components/EventCard";
import { events, categories } from "../../data";

const EventsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 sm:px-6">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Tech Fest Events
          </h1>

          <p className="mt-3 text-slate-600">
            Discover competitions, workshops and showcases.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Event Count */}
        <p className="mb-6 text-sm text-slate-600">
          Showing {filteredEvents.length} events
        </p>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}

          </div>
        ) : (
          <p className="py-12 text-center text-slate-500">
            No events found.
          </p>
        )}

      </div>

    </main>
  );
};

export default EventsPage;
