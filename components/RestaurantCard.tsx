import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Users } from "lucide-react";
import type { Restaurant } from "@/lib/restaurants";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <article className="group overflow-hidden rounded-2xl border-2 border-[#3A7A5F] bg-mez-dark shadow-lg transition hover:-translate-y-1">
      <div className="relative h-40 w-full">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
        />
      </div>
      <div className="bg-[#2D5E46] px-3 py-2 text-center text-xs font-semibold text-white">
        {restaurant.tablesRemaining} tables remaining
      </div>
      <div className="flex items-start justify-between gap-2 px-3 py-3">
        <div>
          <h3 className="font-semibold text-white">{restaurant.name}</h3>
          <p className="text-xs text-[#CFE6DC]">{restaurant.category}</p>
        </div>
        <Link
          href={`/restaurants/${restaurant.slug}`}
          className="flex items-center text-sm font-semibold text-white"
        >
          Book now
          <ChevronRight size={16} className="ml-0.5" />
        </Link>
      </div>
      <div className="flex items-center gap-1 px-3 pb-3 text-[11px] text-[#B8D4C9]">
        <Users size={12} />
        <span>{restaurant.opening} – {restaurant.closing}</span>
      </div>
    </article>
  );
}
