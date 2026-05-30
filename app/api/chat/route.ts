import { NextResponse } from "next/server";
import {
  generateChatReply,
  type ChatMessage,
  type ChatSessionContext,
} from "@/lib/chat";
import { getRestaurants } from "@/lib/firestoreRestaurants";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json({ error: "query is required" }, { status: 400 });
    }

    const history = Array.isArray(body?.history)
      ? (body.history as ChatMessage[]).filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
      : [];

    const context: ChatSessionContext =
      body?.context && typeof body.context === "object"
        ? { lastRestaurantSlug: body.context.lastRestaurantSlug }
        : {};

    const restaurants = await getRestaurants();
    const result = generateChatReply(query, restaurants, { context, history });

    return NextResponse.json({
      reply: result.reply,
      context: result.context,
      action: result.action,
      sources: [],
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
