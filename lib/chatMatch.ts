import type { Restaurant } from "./restaurants";

const STOP_WORDS = new Set([
  "hi",
  "hello",
  "hey",
  "how",
  "many",
  "much",
  "table",
  "tables",
  "available",
  "availability",
  "open",
  "book",
  "booking",
  "reserve",
  "reservation",
  "at",
  "the",
  "a",
  "an",
  "is",
  "are",
  "there",
  "any",
  "for",
  "in",
  "on",
  "mez",
  "restaurant",
  "restaurants",
  "please",
  "tell",
  "me",
  "about",
  "what",
  "where",
  "when",
  "do",
  "does",
  "can",
  "i",
  "get",
  "have",
  "now",
  "left",
  "remaining",
]);

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

/** Match a restaurant name mentioned in the user's message. */
export function findRestaurantInQuery(
  query: string,
  restaurants: Restaurant[]
): Restaurant | null {
  const q = normalize(query);
  if (!q) return null;

  const byNameLength = [...restaurants].sort(
    (a, b) => b.name.length - a.name.length
  );

  for (const r of byNameLength) {
    const name = normalize(r.name);
    if (name.length >= 3 && q.includes(name)) return r;

    const slugPhrase = r.slug.replace(/-/g, " ");
    if (slugPhrase.length >= 3 && q.includes(slugPhrase)) return r;

    const words = name.split(" ").filter((w) => w.length > 2 && !STOP_WORDS.has(w));
    if (words.length >= 2 && words.every((w) => q.includes(w))) return r;
  }

  return null;
}
