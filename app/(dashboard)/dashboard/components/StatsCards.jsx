"use client";

import StatsCard from "./StatsCard";

export default function StatsCards({ cards }) {
  return (
    <section className="w-full">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <StatsCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
