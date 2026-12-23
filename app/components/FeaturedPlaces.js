"use client";

import PlaceCard from "./PlaceCard";

// Client boundary so PlaceCard's interactive handlers (analytics onClick) work
// when embedded on a server-rendered page like the homepage. Phones show three
// cards so the blog list below stays within reach; the link above opens the rest.
export default function FeaturedPlaces({ places }) {
  const list = Array.isArray(places) ? places : [];
  if (list.length === 0) return null;
  return (
    <div className="mt-4 grid gap-4 max-sm:[&>*:nth-child(n+4)]:hidden sm:grid-cols-2 lg:grid-cols-3">
      {list.map((place) => (
        <PlaceCard key={place.slug} place={place} />
      ))}
    </div>
  );
}
