# Mez Web — Development Plan

## Tech Stack
| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Icons | Lucide React |
| Chatbot API | FastAPI (Python) |
| LLM | OpenAI API |
| Vectors | Qdrant Cloud (optional) |
| Chat history | Neon Postgres (optional) |
| Deploy | Vercel (frontend), Railway/Render (backend) |

## File Structure
```
web/
├── .spec/
├── app/              # Pages (App Router)
├── components/
├── lib/              # Data & utilities
├── backend/          # FastAPI
├── public/
└── README.md
```

## Phase 1: Setup (Day 1)
- [x] Next.js + TypeScript + Tailwind
- [x] Spec-Kit `.spec/` folder
- [x] Git & README

## Phase 2: Core Pages (Day 2–3)
- [x] Home, Restaurants list, Restaurant detail
- [x] About, Contact, Reservations
- [x] Navbar, Footer, Restaurant cards

## Phase 3: Chatbot (Day 4–5)
- [x] FastAPI `/chat` endpoint
- [x] RAG context retrieval
- [x] ChatWidget on all pages
- [ ] Production API keys & Qdrant sync

## Phase 4: Deploy (Day 6)
- [ ] Vercel deployment
- [ ] Backend hosting
- [ ] Demo video

## Timeline
Estimated **6 days** for a 2-person group (parallel frontend/backend).
