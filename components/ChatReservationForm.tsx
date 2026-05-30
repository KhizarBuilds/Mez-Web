"use client";

import { useState } from "react";
import { createBooking } from "@/lib/bookings";

type Props = {
  restaurantSlug: string;
  restaurantName: string;
  defaultGuests?: number;
  onSuccess: () => void;
  onCancel: () => void;
};

export default function ChatReservationForm({
  restaurantSlug,
  restaurantName,
  defaultGuests = 2,
  onSuccess,
  onCancel,
}: Props) {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(String(defaultGuests));
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await createBooking({
        email,
        guests: Number(guests),
        date,
        restaurantName,
        restaurantSlug,
        source: "mez-web-chat",
      });
      onSuccess();
    } catch (err) {
      console.error(err);
      setError("Could not save. Check Firestore rules and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 space-y-2 rounded-xl border border-mez-border bg-white p-3 text-left"
    >
      <p className="text-xs font-semibold text-mez-dark">{restaurantName}</p>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <input
        type="date"
        required
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full rounded-lg border border-mez-border px-2 py-1.5 text-xs"
      />
      <select
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        className="w-full rounded-lg border border-mez-border px-2 py-1.5 text-xs"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <option key={n} value={String(n)}>
            {n} guest{n > 1 ? "s" : ""}
          </option>
        ))}
      </select>
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-mez-border px-2 py-1.5 text-xs"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 rounded-lg bg-mez-dark py-2 text-xs font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving…" : "Confirm"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-mez-border px-3 py-2 text-xs text-[#6E6A60]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
