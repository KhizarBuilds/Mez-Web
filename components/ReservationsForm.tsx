"use client";

import Link from "next/link";
import { useState } from "react";
import { createBooking } from "@/lib/bookings";
import type { Restaurant } from "@/lib/restaurants";

export default function ReservationsForm({
  restaurants,
}: {
  restaurants: Restaurant[];
}) {
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    restaurant: restaurants[0]?.slug ?? "",
    date: "",
    guests: "2",
    email: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const selected = restaurants.find((r) => r.slug === form.restaurant);

    try {
      await createBooking({
        email: form.email,
        guests: Number(form.guests),
        date: form.date,
        restaurantName: selected?.name ?? form.restaurant,
        restaurantSlug: form.restaurant,
        source: "mez-web",
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("Could not save to Firestore. Check security rules and try again.");
    } finally {
      setSaving(false);
    }
  };

  if (restaurants.length === 0) {
    return (
      <p className="mt-8 text-[#6E6A60]">
        No restaurants in Firestore yet. Add documents to the{" "}
        <code className="text-mez-accent">restaurants</code> collection.
      </p>
    );
  }

  return (
    <>
      {submitted ? (
        <div className="mt-10 rounded-2xl border border-mez-border bg-white p-8 text-center">
          <p className="font-semibold text-mez-dark">Reservation saved to Firestore!</p>
          <p className="mt-2 text-sm text-[#6E6A60]">
            Your booking was stored in the <code>bookings</code> collection.
          </p>
          <Link href="/restaurants" className="mt-6 inline-block font-semibold text-mez-accent">
            Back to restaurants
          </Link>
        </div>
      ) : (
        <form
          className="mt-8 space-y-4 rounded-2xl border border-mez-border bg-white p-6"
          onSubmit={handleSubmit}
        >
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
          )}
          <label className="block text-sm font-semibold text-mez-dark">
            Restaurant
            <select
              value={form.restaurant}
              onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
              className="mt-1 w-full rounded-xl border border-mez-border px-3 py-2 text-sm"
            >
              {restaurants.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name} ({r.tablesRemaining} tables left)
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-mez-dark">
            Date
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1 w-full rounded-xl border border-mez-border px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm font-semibold text-mez-dark">
            Guests
            <select
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: e.target.value })}
              className="mt-1 w-full rounded-xl border border-mez-border px-3 py-2 text-sm"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={String(n)}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-mez-dark">
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-xl border border-mez-border px-3 py-2 text-sm"
            />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-2xl bg-mez-dark py-3 font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving…" : "Confirm reservation"}
          </button>
        </form>
      )}
    </>
  );
}
