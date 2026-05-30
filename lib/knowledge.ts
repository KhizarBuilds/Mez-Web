import { fallbackRestaurants, type Restaurant } from "./restaurants";

/** Plain-text chunks for RAG indexing and fallback search */
export function buildKnowledgeBase(list: Restaurant[] = fallbackRestaurants): string[] {
  const intro = [
    "Mez is an AI-powered restaurant table booking platform. Tagline: book your perfect table.",
    "Users can browse restaurants by category: Fine Dining, Rooftop Terrace, and New Opening.",
    "Features include table availability, reservations, interactive floor plans, and an AI assistant.",
    "Rooftop venues use skyline deck layouts without traditional window seating rows.",
  ];

  const venueChunks = list.map(
    (r) =>
      `${r.name} (${r.category}): ${r.description} Address: ${r.address}. ` +
      `Hours ${r.opening} to ${r.closing}. ${r.tablesRemaining} tables remaining. ` +
      `Highlights: ${r.highlights.join(", ")}.`
  );

  return [...intro, ...venueChunks];
}

export function searchKnowledge(
  query: string,
  list: Restaurant[] = fallbackRestaurants,
  topK = 4
): string[] {
  const q = query.toLowerCase();
  const chunks = buildKnowledgeBase(list);
  const scored = chunks
    .map((chunk) => {
      const words = q.split(/\s+/).filter(Boolean);
      const score = words.reduce(
        (acc, w) => acc + (chunk.toLowerCase().includes(w) ? 1 : 0),
        0
      );
      return { chunk, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return chunks.slice(0, topK);
  }
  return scored.slice(0, topK).map((x) => x.chunk);
}
