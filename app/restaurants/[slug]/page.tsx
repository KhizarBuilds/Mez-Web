import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, Users } from "lucide-react";
import RestaurantCard from "@/components/RestaurantCard";
import {
  getRelatedRestaurants,
  getRestaurantBySlug,
  getRestaurants,
} from "@/lib/firestoreRestaurants";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const { fallbackRestaurants } = await import("@/lib/restaurants");
  const slugs = new Set<string>();
  try {
    const list = await getRestaurants();
    list.forEach((r) => slugs.add(r.slug));
  } catch {
    /* use fallback slugs below */
  }
  fallbackRestaurants.forEach((r) => slugs.add(r.slug));
  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function RestaurantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlug(slug);
  if (!restaurant) notFound();

  const related = await getRelatedRestaurants(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="overflow-hidden rounded-3xl border border-mez-border bg-white shadow-sm">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>
        <div className="p-6 md:p-8">
          <p className="text-sm font-semibold text-mez-accent">{restaurant.category}</p>
          <h1 className="font-display text-4xl font-bold text-mez-dark">
            {restaurant.name}
          </h1>
          <p className="mt-4 text-[#4F4B43] leading-relaxed">{restaurant.description}</p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-mez-mint px-3 py-1">
              <MapPin size={16} /> {restaurant.address}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-mez-mint px-3 py-1">
              <Clock size={16} /> {restaurant.opening} – {restaurant.closing}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2D5E46] px-3 py-1 font-semibold text-white">
              <Users size={16} /> {restaurant.tablesRemaining} tables remaining
            </span>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {restaurant.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-mez-border px-3 py-1 text-xs font-medium"
              >
                {h}
              </li>
            ))}
          </ul>

          <Link
            href="/reservations"
            className="mt-8 inline-block rounded-2xl bg-mez-dark px-6 py-3 font-semibold text-white hover:bg-mez-accent"
          >
            Reserve a table
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-mez-dark">You may also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
