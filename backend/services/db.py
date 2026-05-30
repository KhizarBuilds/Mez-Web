import os
from typing import Optional

_conn = None


def get_connection():
    global _conn
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        return None
    if _conn is None:
        import psycopg

        _conn = psycopg.connect(database_url)
        _ensure_table(_conn)
    return _conn


def _ensure_table(conn) -> None:
    with conn.cursor() as cur:
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS chat_messages (
                id SERIAL PRIMARY KEY,
                session_id TEXT NOT NULL,
                role TEXT NOT NULL,
                content TEXT NOT NULL,
                created_at TIMESTAMPTZ DEFAULT NOW()
            );
            """
        )
    conn.commit()


def save_message(session_id: str, role: str, content: str) -> None:
    conn = get_connection()
    if not conn:
        return
    with conn.cursor() as cur:
        cur.execute(
            "INSERT INTO chat_messages (session_id, role, content) VALUES (%s, %s, %s)",
            (session_id, role, content),
        )
    conn.commit()


def get_history(session_id: str, limit: int = 10) -> list:
    conn = get_connection()
    if not conn:
        return []
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT role, content FROM chat_messages
            WHERE session_id = %s
            ORDER BY created_at DESC
            LIMIT %s
            """,
            (session_id, limit),
        )
        rows = cur.fetchall()
    return [{"role": r[0], "content": r[1]} for r in reversed(rows)]
