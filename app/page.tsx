import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import RestaurantCard from "@/components/RestaurantCard";
import { getRestaurants } from "@/lib/firestoreRestaurants";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const restaurants = await getRestaurants();
  const featured = restaurants.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[#FBF7F2] px-4 pb-16 pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EDE4D8] bg-white/70 px-3 py-2 text-xs font-semibold text-[#4F4B43]">
              <Star size={14} className="text-mez-gold" />
              Book. Dine. Delight.
            </span>
          </div>

          <div className="mt-8 text-center">
            <h1 className="font-display text-5xl font-extrabold tracking-wide text-[#0F2C22] md:text-6xl">
              Mez
            </h1>
            <p className="mt-2 text-sm tracking-widest text-[#6E6A60]">
              book your perfect table
            </p>
            <p className="mx-auto mt-6 max-w-xl text-lg text-[#4F4B43]">
              Discover curated restaurants, check live table availability, and reserve
              your spot with our AI assistant.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/restaurants"
                className="inline-flex items-center rounded-2xl bg-mez-dark px-6 py-3 font-semibold text-white hover:bg-mez-accent"
              >
                Browse restaurants
                <ArrowRight className="ml-2" size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center rounded-2xl border border-mez-border bg-white px-6 py-3 font-semibold text-mez-dark"
              >
                Learn more
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-md overflow-hidden rounded-t-[180px] rounded-b-3xl border border-[#EEE3D6] bg-[#F3EEE6]">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
              alt="Dining experience"
              width={900}
              height={500}
              className="h-[340px] w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-mez-accent">
              <Sparkles size={16} /> Featured
            </p>
            <h2 className="font-display text-3xl font-bold text-mez-dark">
              Popular this week
            </h2>
          </div>
          <Link href="/restaurants" className="text-sm font-semibold text-mez-accent">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-mez-dark">About Mez</h2>
          <p className="mt-4 text-[#4F4B43] leading-relaxed">
            Mez brings the mobile booking experience to the web with category-specific
            floor plans, synced table counts, and an AI chatbot trained on venue
            details—built for the AI Driven Website Development project.
          </p>
          <Link
            href="/reservations"
            className="mt-6 inline-block rounded-2xl bg-mez-dark px-6 py-3 font-semibold text-white"
          >
            Start a reservation
          </Link>
        </div>
      </section>
    </>
  );
}
