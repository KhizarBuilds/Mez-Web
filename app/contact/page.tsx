"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-mez-dark">Contact</h1>
      <p className="mt-2 text-[#6E6A60]">Questions about Mez or partnership inquiries.</p>

      <ul className="mt-8 space-y-4 text-sm">
        <li className="flex items-center gap-3">
          <Mail className="text-mez-accent" size={20} />
          support@mez-booking.example
        </li>
        <li className="flex items-center gap-3">
          <Phone className="text-mez-accent" size={20} />
          +1 (555) 012-MEZ
        </li>
        <li className="flex items-center gap-3">
          <MapPin className="text-mez-accent" size={20} />
          Available nationwide — demo locations in the US
        </li>
      </ul>

      <form
        className="mt-10 space-y-4 rounded-2xl border border-mez-border bg-white p-6"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <input
          required
          placeholder="Your name"
          className="w-full rounded-xl border border-mez-border px-4 py-3 text-sm outline-none focus:border-mez-accent"
        />
        <input
          required
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border border-mez-border px-4 py-3 text-sm outline-none focus:border-mez-accent"
        />
        <textarea
          required
          rows={4}
          placeholder="Message"
          className="w-full rounded-xl border border-mez-border px-4 py-3 text-sm outline-none focus:border-mez-accent"
        />
        <button
          type="submit"
          className="w-full rounded-2xl bg-mez-dark py-3 font-semibold text-white"
        >
          Send message
        </button>
        {sent && (
          <p className="text-center text-sm text-mez-accent">
            Thanks! We&apos;ll get back to you soon. (Demo form — no backend mailer.)
          </p>
        )}
      </form>
    </div>
  );
}
