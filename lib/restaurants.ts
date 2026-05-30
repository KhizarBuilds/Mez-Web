export type RestaurantCategory =
  | "Fine Dining"
  | "Rooftop Terrace"
  | "New Opening";

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  address: string;
  image: string;
  category: RestaurantCategory;
  tablesRemaining: number;
  opening: string;
  closing: string;
  description: string;
  highlights: string[];
};

export const fallbackRestaurants: Restaurant[] = [
  {
    id: "1",
    slug: "vegas-strip-cafe",
    name: "Vegas Strip Cafe",
    address: "123 Main Street, Suite 150, Las Vegas, NV 89109",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    category: "Fine Dining",
    tablesRemaining: 3,
    opening: "10:00 AM",
    closing: "11:30 PM",
    description:
      "Elegant dining with seasonal menus, private booths, and sommelier-curated pairings in the heart of the strip.",
    highlights: ["Chef's tasting menu", "Wine cellar", "Window seating"],
  },
  {
    id: "2",
    slug: "skyline-terrace",
    name: "Skyline Terrace",
    address: "4250 Salzedo St, Miami, FL 33146",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    category: "Rooftop Terrace",
    tablesRemaining: 5,
    opening: "12:00 PM",
    closing: "12:00 AM",
    description:
      "Open-air rooftop with skyline views, craft cocktails, and lounge seating—no traditional window rows, just skyline decks.",
    highlights: ["Sunset deck", "Rooftop bar", "Live DJ weekends"],
  },
  {
    id: "3",
    slug: "urban-fork-new",
    name: "Urban Fork New",
    address: "789 Pine Street, Seattle, WA 98101",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    category: "New Opening",
    tablesRemaining: 2,
    opening: "09:00 AM",
    closing: "10:30 PM",
    description:
      "Modern neighborhood spot with chef's counter, communal tables, and a focus on local Pacific Northwest ingredients.",
    highlights: ["Grand opening specials", "Chef's counter", "Brunch menu"],
  },
  {
    id: "4",
    slug: "mezzanine-garden",
    name: "Mezzanine Garden",
    address: "88 Orchard Lane, Austin, TX 78701",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    category: "Fine Dining",
    tablesRemaining: 4,
    opening: "11:00 AM",
    closing: "10:00 PM",
    description:
      "Garden-to-table fine dining with herb walls, tasting flights, and intimate tables for celebrations.",
    highlights: ["Garden patio", "Tasting menu", "Vegan options"],
  },
  {
    id: "5",
    slug: "harbor-lights",
    name: "Harbor Lights",
    address: "220 Pier Road, San Diego, CA 92101",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    category: "Rooftop Terrace",
    tablesRemaining: 6,
    opening: "04:00 PM",
    closing: "01:00 AM",
    description:
      "Waterfront rooftop with fire pits, seafood towers, and panoramic harbor views.",
    highlights: ["Harbor view", "Seafood bar", "Fire pit tables"],
  },
  {
    id: "6",
    slug: "ember-and-oak",
    name: "Ember & Oak",
    address: "15 Mill Street, Portland, OR 97204",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    category: "New Opening",
    tablesRemaining: 3,
    opening: "05:00 PM",
    closing: "11:00 PM",
    description:
      "Wood-fired kitchen and craft cocktail program in a restored brick warehouse.",
    highlights: ["Wood-fired grill", "Craft cocktails", "Private dining room"],
  },
];

export const categories: RestaurantCategory[] = [
  "Fine Dining",
  "Rooftop Terrace",
  "New Opening",
];

/** @deprecated Use getRestaurants() from firestoreRestaurants for live Firestore data */
export const restaurants = fallbackRestaurants;

export function getRestaurantBySlugLocal(slug: string) {
  return fallbackRestaurants.find((r) => r.slug === slug);
}

export function getRelatedRestaurantsLocal(slug: string, limit = 3) {
  const current = getRestaurantBySlugLocal(slug);
  if (!current) return fallbackRestaurants.slice(0, limit);
  return fallbackRestaurants
    .filter((r) => r.slug !== slug && r.category === current.category)
    .slice(0, limit);
}
