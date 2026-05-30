from fastapi import APIRouter
from pydantic import BaseModel

from services import db, rag

router = APIRouter()


class ChatRequest(BaseModel):
    query: str
    session_id: str = "default"


class ChatResponse(BaseModel):
    reply: str
    sources: list[str]


@router.post("/chat", response_model=ChatResponse)
async def chat(body: ChatRequest):
    # 1. Retrieve relevant content (keyword + optional Qdrant sync)
    rag.sync_qdrant_if_configured()
    context = rag.search_chunks(body.query)

    # 2. Generate response
    reply = rag.generate_reply(body.query, context)

    # 3. Save to Neon Postgres when DATABASE_URL is set
    db.save_message(body.session_id, "user", body.query)
    db.save_message(body.session_id, "assistant", reply)

    # 4. Return response
    return ChatResponse(reply=reply, sources=context)
