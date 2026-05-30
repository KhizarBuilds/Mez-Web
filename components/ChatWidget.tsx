"use client";

import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ChatReservationForm from "@/components/ChatReservationForm";
import type { ChatSessionContext } from "@/lib/chat";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
  reserveForm?: { restaurantSlug: string; restaurantName: string };
  formDone?: boolean;
};

/** Built-in Next.js API works with only `npm run dev`. Set NEXT_PUBLIC_CHAT_API_URL for FastAPI. */
const EXTERNAL_API = process.env.NEXT_PUBLIC_CHAT_API_URL?.replace(/\/$/, "");

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionContext, setSessionContext] = useState<ChatSessionContext>({});
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm the Mez assistant. Ask about restaurants, availability, categories, or how to book a table.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const query = input.trim();
    if (!query || loading) return;

    setInput("");
    const history = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));
    setMessages((m) => [...m, { role: "user", content: query }]);
    setLoading(true);

    try {
      const endpoints = EXTERNAL_API
        ? [`${EXTERNAL_API}/chat`, "/api/chat"]
        : ["/api/chat"];

      let lastError: Error | null = null;
      for (const url of endpoints) {
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              query,
              session_id: "mez-web-session",
              history,
              context: sessionContext,
            }),
          });
          if (!res.ok) throw new Error("Chat request failed");
          const data = await res.json();

          if (data.context) {
            setSessionContext(data.context);
          }

          const assistantMsg: Message = {
            role: "assistant",
            content: data.reply || "No response.",
          };

          if (data.action?.type === "reserve_form") {
            assistantMsg.reserveForm = {
              restaurantSlug: data.action.restaurantSlug,
              restaurantName: data.action.restaurantName,
            };
          }

          setMessages((m) => [...m, assistantMsg]);
          lastError = null;
          break;
        } catch (e) {
          lastError = e instanceof Error ? e : new Error("Chat failed");
        }
      }
      if (lastError) throw lastError;
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Something went wrong. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-mez-dark text-white shadow-xl transition hover:bg-mez-accent",
          open && "hidden"
        )}
        aria-label="Open chat"
      >
        <MessageCircle size={26} />
      </button>

      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[min(520px,80vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-mez-border bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-mez-dark px-4 py-3 text-white">
            <div>
              <p className="font-semibold">Mez Assistant</p>
              <p className="text-xs text-[#CFE6DC]">Book tables in chat</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[95%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap",
                  msg.role === "user"
                    ? "ml-auto bg-mez-accent text-white"
                    : "bg-mez-mint text-[#2A2A2A]"
                )}
              >
                {msg.content}
                {msg.reserveForm && !msg.formDone && (
                  <ChatReservationForm
                    restaurantSlug={msg.reserveForm.restaurantSlug}
                    restaurantName={msg.reserveForm.restaurantName}
                    onSuccess={() => {
                      setMessages((m) =>
                        m.map((row, j) =>
                          j === i
                            ? {
                                ...row,
                                formDone: true,
                                content: `${row.content}\n\n✓ Reservation confirmed and saved to Firestore.`,
                              }
                            : row
                        )
                      );
                    }}
                    onCancel={() => {
                      setMessages((m) =>
                        m.map((row, j) =>
                          j === i
                            ? {
                                ...row,
                                formDone: true,
                                content: `${row.content}\n\n(Cancelled — say **reserve a table** to try again.)`,
                              }
                            : row
                        )
                      );
                    }}
                  />
                )}
              </div>
            ))}
            {loading && (
              <div className="max-w-[80%] rounded-2xl bg-mez-mint px-3 py-2 text-sm text-[#6E6A60]">
                Typing…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            className="flex gap-2 border-t border-mez-border p-3"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tables at Clock Tower… or reserve for me"
              className="flex-1 rounded-xl border border-mez-border px-3 py-2 text-sm outline-none focus:border-mez-accent"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-mez-dark p-2 text-white disabled:opacity-50"
              aria-label="Send"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
