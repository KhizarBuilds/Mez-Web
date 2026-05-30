import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import {
  categories,
  fallbackRestaurants,
  type Restaurant,
  type RestaurantCategory,
} from "./restaurants";
import { slugify } from "./utils";

const normalizeCategory = (value: unknown): RestaurantCategory => {
  const raw = String(value ?? "").trim();
  const match = categories.find((c) => c.toLowerCase() === raw.toLowerCase());
  return match ?? "Fine Dining";
};

export function mapFirestoreDoc(
  id: string,
  data: Record<string, unknown>
): Restaurant | null {
  const name = String(data.name ?? "").trim();
  if (!name) return null;

  const slug =
    String(data.slug ?? "").trim() || slugify(name);
  const category = normalizeCategory(data.category);
  const tablesRaw = Number(data.tablesRemaining);
  const tablesRemaining =
    Number.isFinite(tablesRaw) && tablesRaw > 0 ? Math.floor(tablesRaw) : 2;

  const description =
    String(data.description ?? "").trim() ||
    `Enjoy ${category.toLowerCase()} at ${name}. Book your table on Mez.`;

  const highlightsRaw = data.highlights;
  const highlights = Array.isArray(highlightsRaw)
    ? highlightsRaw.map(String).filter(Boolean)
    : [category, `${tablesRemaining} tables available`];

  return {
    id,
    slug,
    name,
    address: String(data.address ?? "Address available on request"),
    image:
      String(data.image ?? "").trim() ||
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    category,
    tablesRemaining,
    opening: String(data.opening ?? "10:00 AM"),
    closing: String(data.closing ?? "10:00 PM"),
    description,
    highlights,
  };
}

const withTimeout = <T>(promise: Promise<T>, ms = 12000): Promise<T> =>
  Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("Firestore request timed out")), ms)
    ),
  ]);

export async function fetchRestaurantsFromFirestore(): Promise<Restaurant[]> {
  const snapshot = await withTimeout(getDocs(collection(db, "restaurants")));
  const items: Restaurant[] = [];

  snapshot.forEach((docSnap) => {
    const mapped = mapFirestoreDoc(docSnap.id, docSnap.data() as Record<string, unknown>);
    if (mapped) items.push(mapped);
  });

  return items.sort((a, b) => a.name.localeCompare(b.name));
}

function normalizeSlug(value: string) {
  return value.trim().toLowerCase();
}

export function matchesRestaurantSlug(restaurant: Restaurant, slug: string) {
  const target = normalizeSlug(slug);
  return (
    normalizeSlug(restaurant.slug) === target ||
    slugify(restaurant.name) === target
  );
}

export function findRestaurantBySlug(
  list: Restaurant[],
  slug: string
): Restaurant | undefined {
  return list.find((r) => matchesRestaurantSlug(r, slug));
}

/** Firestore wins when the same slug exists in both sources. */
export function mergeRestaurantLists(
  firestore: Restaurant[],
  fallback = fallbackRestaurants
): Restaurant[] {
  const bySlug = new Map<string, Restaurant>();
  for (const r of fallback) {
    bySlug.set(normalizeSlug(r.slug), r);
  }
  for (const r of firestore) {
    bySlug.set(normalizeSlug(r.slug), r);
  }
  return Array.from(bySlug.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

export async function getRestaurants(): Promise<Restaurant[]> {
  try {
    const fromDb = await fetchRestaurantsFromFirestore();
    if (fromDb.length > 0) return mergeRestaurantLists(fromDb);
    console.warn("Firestore restaurants empty — using fallback data.");
    return fallbackRestaurants;
  } catch (error) {
    console.error("Firestore fetch failed:", error);
    return fallbackRestaurants;
  }
}

export async function getRestaurantBySlug(slug: string) {
  const target = normalizeSlug(slug);
  if (!target) return null;

  try {
    const fromDb = await fetchRestaurantsFromFirestore();
    const fromFirestore = findRestaurantBySlug(fromDb, target);
    if (fromFirestore) return fromFirestore;
  } catch (error) {
    console.error("Firestore slug lookup failed:", error);
  }

  return findRestaurantBySlug(fallbackRestaurants, target) ?? null;
}

export async function getRelatedRestaurants(slug: string, limit = 3) {
  const list = await getRestaurants();
  const current = findRestaurantBySlug(list, slug);
  if (!current) return list.slice(0, limit);
  return list
    .filter(
      (r) =>
        !matchesRestaurantSlug(r, slug) && r.category === current.category
    )
    .slice(0, limit);
}
