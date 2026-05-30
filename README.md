# Mez — AI Restaurant Booking Website

Web version of the **Mez** mobile app, built for the **AI Driven Website Development** course (Spec-Kit Plus + Next.js + RAG chatbot).

**Domain:** Food & Restaurant — table booking  
**Tagline:** *book your perfect table*

## Features
- Responsive marketing homepage with hero & featured venues
- Restaurant listing with search and category filters
- Dynamic restaurant detail pages
- Reservations request form
- About & Contact pages
- Floating **RAG chatbot** (FastAPI + OpenAI, optional Qdrant + Neon)
- Spec-Kit documentation in `.spec/`

## Tech Stack
| Area | Stack |
|------|--------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Icons | Lucide React |
| Backend | FastAPI, OpenAI, Qdrant (optional), Neon Postgres (optional) |
| Deploy | Vercel (frontend) |

## Pages (6)
1. `/` — Home  
2. `/restaurants` — Listing  
3. `/restaurants/[slug]` — Detail  
4. `/reservations` — Booking form  
5. `/about` — Project info  
6. `/contact` — Contact form  

## Run Locally

### Frontend
```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Chatbot backend
```bash
cd web/backend
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
cp ../.env.example .env    # add OPENAI_API_KEY etc.
uvicorn main:app --reload --port 8000
```

Set in `web/.env.local`:
```
NEXT_PUBLIC_CHAT_API_URL=http://localhost:8000
```

## Environment Variables
See `.env.example` for:
- `NEXT_PUBLIC_CHAT_API_URL`
- `OPENAI_API_KEY`
- `QDRANT_URL`, `QDRANT_API_KEY`, `QDRANT_COLLECTION`
- `DATABASE_URL` (Neon)

Without API keys, the chatbot still responds using keyword-based context from Mez restaurant data.

## Deploy (Vercel)
1. Push repo to GitHub (public)
2. Import `web` folder as project root **or** set root directory to `web` in Vercel
3. Add `NEXT_PUBLIC_CHAT_API_URL` → your deployed FastAPI URL
4. Deploy backend to Railway/Render and allow CORS

## Spec-Kit Plus
- `.spec/constitution.md` — principles & standards  
- `.spec/plan.md` — phases & checklist  
- `.spec/tasks/` — 8 task files (001–008)  

## Mobile App
The original Expo/React Native app remains in the parent `Mez/` folder.

## Screenshots
Add screenshots to `public/screenshots/` before submission.

## Group Submission Checklist
- [ ] Public GitHub repository  
- [ ] Vercel live URL  
- [ ] 2–3 min demo video (YouTube/Drive)  
- [ ] README complete  
- [ ] `.spec/` documented  
- [ ] Both members contributed  

## License
Educational project — Mez © 2026
