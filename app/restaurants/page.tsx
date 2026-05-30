"use client";

import { useEffect, useState } from "react";
import RestaurantsClient from "@/components/RestaurantsClient";
import { fallbackRestaurants, type Restaurant } from "@/lib/restaurants";

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const { fetchRestaurantsFromFirestore } = await import(
          "@/lib/firestoreRestaurants"
        );
        const data = await fetchRestaurantsFromFirestore();
        if (!active) return;
        if (data.length > 0) {
          setRestaurants(data);
        } else {
          setError("No restaurants in Firestore yet — showing sample data.");
          setRestaurants(fallbackRestaurants);
        }
      } catch (err) {
        console.error("Firestore load error:", err);
        if (active) {
          setError("Could not load Firestore — showing sample data.");
          setRestaurants(fallbackRestaurants);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {loading && (
        <p className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-[#6E6A60]">
          Loading restaurants…
        </p>
      )}
      {error && !loading && (
        <p className="mx-auto max-w-6xl px-4 py-2 text-center text-sm text-amber-700">
          {error}
        </p>
      )}
      {!loading && <RestaurantsClient initialRestaurants={restaurants} />}
    </>
  );
}
