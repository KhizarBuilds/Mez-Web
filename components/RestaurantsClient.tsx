"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import RestaurantCard from "@/components/RestaurantCard";
import { categories, type Restaurant, type RestaurantCategory } from "@/lib/restaurants";

export default function RestaurantsClient({
  initialRestaurants,
}: {
  initialRestaurants: Restaurant[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<RestaurantCategory | "All">("All");

  const filtered = useMemo(() => {
    return initialRestaurants.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || r.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [initialRestaurants, search, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-4xl font-bold text-mez-dark">Restaurants</h1>
      <p className="mt-2 text-[#6E6A60]">
        Live from Firestore — fine dining, rooftops, and new openings.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center rounded-2xl border border-mez-border bg-white px-4 py-3">
          <Search size={20} className="text-[#6A8077]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search restaurants or locations"
            className="ml-3 flex-1 bg-transparent text-sm outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                category === cat
                  ? "bg-mez-dark text-white"
                  : "border border-mez-border bg-white text-[#4F4B43]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-[#6E6A60]">
          No restaurants match your search.
        </p>
      )}
    </div>
  );
}
