import os
from typing import List

from openai import OpenAI

# Knowledge chunks — mirrors web/lib/knowledge.ts content
KNOWLEDGE_CHUNKS: List[str] = [
    "Mez is an AI-powered restaurant table booking platform. Tagline: book your perfect table.",
    "Categories: Fine Dining, Rooftop Terrace, New Opening.",
    "Vegas Strip Cafe (Fine Dining): Elegant strip dining. Las Vegas. 3 tables remaining.",
    "Skyline Terrace (Rooftop Terrace): Open-air rooftop, no window rows. Miami. 5 tables remaining.",
    "Urban Fork New (New Opening): Chef's counter in Seattle. 2 tables remaining.",
]


def search_chunks(query: str, top_k: int = 4) -> List[str]:
    q = query.lower()
    words = [w for w in q.split() if len(w) > 2]
    scored = []
    for chunk in KNOWLEDGE_CHUNKS:
        score = sum(1 for w in words if w in chunk.lower())
        scored.append((score, chunk))
    scored.sort(key=lambda x: x[0], reverse=True)
    hits = [c for s, c in scored if s > 0][:top_k]
    return hits if hits else KNOWLEDGE_CHUNKS[:top_k]


def generate_reply(query: str, context: List[str]) -> str:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        ctx = "\n".join(f"- {c}" for c in context)
        return (
            f"Based on Mez's listings:\n{ctx}\n\n"
            f"(Configure OPENAI_API_KEY for full LLM responses.) "
            f"You asked: {query}"
        )

    client = OpenAI(api_key=api_key)
    context_text = "\n".join(context)
    completion = client.chat.completions.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        messages=[
            {
                "role": "system",
                "content": (
                    "You are Mez's helpful restaurant booking assistant. "
                    "Answer only using the provided context about restaurants and Mez."
                ),
            },
            {
                "role": "user",
                "content": f"Context:\n{context_text}\n\nQuestion: {query}",
            },
        ],
        max_tokens=400,
    )
    return completion.choices[0].message.content or "I could not generate a response."


def sync_qdrant_if_configured() -> None:
    """Optional: upsert chunks to Qdrant when credentials are set."""
    url = os.getenv("QDRANT_URL")
    api_key = os.getenv("QDRANT_API_KEY")
    collection = os.getenv("QDRANT_COLLECTION", "mez_knowledge")
    if not url or not api_key:
        return

    try:
        from qdrant_client import QdrantClient
        from qdrant_client.models import Distance, PointStruct, VectorParams

        client = QdrantClient(url=url, api_key=api_key)
        openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

        if not client.collection_exists(collection):
            client.create_collection(
                collection_name=collection,
                vectors_config=VectorParams(size=1536, distance=Distance.COSINE),
            )

        points = []
        for i, text in enumerate(KNOWLEDGE_CHUNKS):
            emb = openai_client.embeddings.create(
                model="text-embedding-3-small",
                input=text,
            )
            vector = emb.data[0].embedding
            points.append(PointStruct(id=i, vector=vector, payload={"text": text}))

        client.upsert(collection_name=collection, points=points)
    except Exception:
        pass  # Fallback to keyword search if Qdrant fails
