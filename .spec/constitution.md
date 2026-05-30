# Mez Web — Constitution

## Mission
Help diners discover restaurants and book the perfect table through a fast, trustworthy, AI-assisted web experience.

## Core Principles
1. **User-first** — Clear navigation, mobile-responsive layouts, and visible table availability.
2. **Consistency** — Match the Mez mobile brand (green palette, “book your perfect table”).
3. **AI with guardrails** — Chatbot answers from indexed venue content only.
4. **Performance** — Static generation where possible; optimized images.
5. **Documented** — Spec-Kit tasks, README, and deployment instructions.

## Technical Standards
- Next.js 15 App Router + TypeScript
- Tailwind CSS for styling
- Component-based architecture in `/components`
- FastAPI backend for RAG chatbot
- Environment variables for all secrets

## Design Guidelines
- Mobile-first responsive design
- Mez colors: `#0B2A20`, `#03402F`, `#F2FAF7`
- Serif display font for “Mez” wordmark
- Accessible contrast and focus states

## Development Rules
- No secrets in Git
- Type-safe props and data models
- One concern per component
- Test pages in Chrome DevTools mobile view before submission
