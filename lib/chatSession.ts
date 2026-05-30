import type { Restaurant } from "./restaurants";
import { searchKnowledge } from "./knowledge";
import { findRestaurantInQuery } from "./chatMatch";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type ChatSessionContext = {
  lastRestaurantSlug?: string;
};

export type ChatAction =
  | { type: "none" }
  | { type: "reserve_form"; restaurantSlug: string; restaurantName: string };

export type ChatResult = {
  reply: string;
  context: ChatSessionContext;
  action: ChatAction;
};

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
  "one",
  "two",
  "three",
]);

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function findRestaurantBySlug(slug: string, restaurants: Restaurant[]) {
  return restaurants.find((r) => r.slug === slug);
}

/** Last venue mentioned in the thread (user or assistant messages). */
export function findRestaurantInHistory(
  history: ChatMessage[],
  restaurants: Restaurant[]
): Restaurant | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const found = findRestaurantInQuery(history[i].content, restaurants);
    if (found) return found;
  }
  return null;
}

export function resolveRestaurant(
  query: string,
  restaurants: Restaurant[],
  context: ChatSessionContext,
  history: ChatMessage[]
): Restaurant | null {
  return (
    findRestaurantInQuery(query, restaurants) ??
    (context.lastRestaurantSlug
      ? findRestaurantBySlug(context.lastRestaurantSlug, restaurants) ?? null
      : null) ??
    findRestaurantInHistory(history, restaurants)
  );
}

export function isReservationIntent(query: string) {
  const q = query.trim();
  if (/how many|availability|tables?\s+(left|remaining|available)/i.test(q)) {
    return false;
  }
  return /reserve|reservation|book\s+(a\s+)?table|hold\s+(a\s+)?table|table\s+for\s+me|book\s+for\s+me|make\s+a\s+booking/i.test(
    q
  );
}

function isTablesQuestion(query: string) {
  if (isReservationIntent(query)) return false;
  return /tables?|available|availability|left|remaining/i.test(query);
}

function isAmbienceQuestion(query: string) {
  return /ambience|ambiance|atmosphere|romantic|vibe|best.*(place|restaurant|spot)/i.test(
    query
  );
}

function isGreetingOnly(query: string) {
  const stripped = normalize(query).replace(
    new RegExp(`\\b(${[...STOP_WORDS].join("|")})\\b`, "g"),
    " "
  );
  return stripped.length < 3 && /^(hi|hello|hey)\b/i.test(query.trim());
}

function replyTablesForRestaurant(r: Restaurant): string {
  const n = r.tablesRemaining;
  if (n <= 0) {
    return `**${r.name}** has no tables available right now. Try another date or pick a different restaurant.`;
  }
  const tableWord = n === 1 ? "table" : "tables";
  return [
    `**${r.name}** — **${n}** ${tableWord} available`,
    `${r.category} · ${r.address}`,
    `Hours: ${r.opening} – ${r.closing}`,
    ``,
    `To book, say **"reserve a table"** or use the form below.`,
  ].join("\n");
}

function replyAboutRestaurant(r: Restaurant): string {
  return [
    `**${r.name}** (${r.category})`,
    r.description,
    `${r.tablesRemaining} tables available · ${r.opening} – ${r.closing}`,
    r.address,
  ].join("\n");
}

function replyGenericAvailability(restaurants: Restaurant[]): string {
  const available = restaurants
    .filter((r) => r.tablesRemaining > 0)
    .sort((a, b) => b.tablesRemaining - a.tablesRemaining);

  if (available.length === 0) {
    return "No tables are available right now. Try again later.";
  }

  const top = available.slice(0, 6);
  return (
    `**Tables available** (top ${top.length}):\n\n` +
    top.map((r) => `• **${r.name}** — **${r.tablesRemaining}** tables`).join("\n") +
    `\n\nTo reserve, say **"reserve at [name]"** (e.g. reserve at Clock Tower).`
  );
}

function startReservation(r: Restaurant): ChatResult {
  if (r.tablesRemaining <= 0) {
    return {
      reply: `Sorry — **${r.name}** has no tables left. Pick another restaurant or try another date.`,
      context: { lastRestaurantSlug: r.slug },
      action: { type: "none" },
    };
  }

  return {
    reply: `**Reserve at ${r.name}**\n${r.tablesRemaining} tables available · ${r.category}\n\nFill in your details below to confirm.`,
    context: { lastRestaurantSlug: r.slug },
    action: {
      type: "reserve_form",
      restaurantSlug: r.slug,
      restaurantName: r.name,
    },
  };
}

export function generateChatReply(
  query: string,
  restaurants: Restaurant[],
  options: {
    context?: ChatSessionContext;
    history?: ChatMessage[];
  } = {}
): ChatResult {
  const trimmed = query.trim();
  const context: ChatSessionContext = { ...options.context };
  const history = options.history ?? [];
  const none: ChatAction = { type: "none" };

  if (!trimmed) {
    return {
      reply: 'Ask about a venue or say **"reserve at Clock Tower"**.',
      context,
      action: none,
    };
  }

  if (isGreetingOnly(trimmed)) {
    return {
      reply: 'Hi! Try **"tables at Cafe Hawaii"** or **"reserve a table at Clock Tower"**.',
      context,
      action: none,
    };
  }

  const venueFromQuery = findRestaurantInQuery(trimmed, restaurants);
  const venue = resolveRestaurant(trimmed, restaurants, context, history);

  if (venueFromQuery || venue) {
    const active = venueFromQuery ?? venue!;
    context.lastRestaurantSlug = active.slug;
  }

  if (isReservationIntent(trimmed)) {
    const target = venueFromQuery ?? venue;
    if (target) {
      return startReservation(target);
    }
    return {
      reply:
        'Which restaurant? Say **"reserve at Clock Tower"** or ask about a venue first, then **"reserve a table for me"**.',
      context,
      action: none,
    };
  }

  if (venueFromQuery) {
    if (isTablesQuestion(trimmed)) {
      return { reply: replyTablesForRestaurant(venueFromQuery), context, action: none };
    }
    return { reply: replyAboutRestaurant(venueFromQuery), context, action: none };
  }

  if (venue && isTablesQuestion(trimmed)) {
    return { reply: replyTablesForRestaurant(venue), context, action: none };
  }

  if (isAmbienceQuestion(trimmed)) {
    const fine = restaurants.filter((r) => r.category === "Fine Dining").slice(0, 3);
    const rooftop = restaurants.filter((r) => r.category === "Rooftop Terrace").slice(0, 3);
    return {
      reply: [
        "**Best ambience:**",
        "",
        ...fine.map((r) => `• **${r.name}** — ${r.highlights[0] ?? r.category}`),
        "",
        ...rooftop.map((r) => `• **${r.name}** (Rooftop)`),
      ].join("\n"),
      context,
      action: none,
    };
  }

  if (isTablesQuestion(trimmed)) {
    return { reply: replyGenericAvailability(restaurants), context, action: none };
  }

  if (/rooftop|terrace/i.test(trimmed)) {
    const list = restaurants.filter((r) => r.category === "Rooftop Terrace");
    return {
      reply:
        "**Rooftop:**\n\n" +
        list.map((r) => `• **${r.name}** — ${r.tablesRemaining} tables`).join("\n"),
      context,
      action: none,
    };
  }

  const knowledge = searchKnowledge(trimmed, restaurants, 2);
  if (knowledge.length > 0) {
    return {
      reply: knowledge.map((c) => `• ${c}`).join("\n\n"),
      context,
      action: none,
    };
  }

  return {
    reply: 'Try **"tables at Clock Tower"** or **"reserve a table for me"** (after asking about a restaurant).',
    context,
    action: none,
  };
}
