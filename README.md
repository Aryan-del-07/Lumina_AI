# Lumina AI

An AI-powered book marketplace where users can search, buy, sell, and analyze books — with Google Gemini providing real-time intelligence instead of a static database.

---

## What Makes This Different

Most book apps rely on pre-indexed databases. Lumina uses **Google Search Grounding** through the Gemini API, which means every book search pulls live data from the web — current ratings, up-to-date summaries, and verified sources. The results aren't cached or stale; they're generated in real-time with citations.

### Key Technical Decisions

- **Search Grounding over static data** — Gemini's `googleSearch` tool provides real-time book data with source attribution, eliminating the need to maintain a book database
- **Gemini Vision for cover analysis** — Users upload a photo of a book cover; Gemini identifies the book, assesses condition, and suggests a resale price
- **Parallel API calls** — Book search, cover fetching (Google Books API), and quick summary generation run concurrently via `Promise.all` for faster results
- **Client-side architecture** — Single-page app with no backend; all AI processing happens through direct Gemini API calls

---

## Features

| Feature | How It Works |
|---------|-------------|
| **Book Search** | Queries Gemini with Google Search Grounding for live ratings, summaries, and sourced data |
| **Book Analyzer** | Upload a cover photo → Gemini Vision identifies the book, assesses condition, suggests resale price |
| **Lumina Sage** | Multi-turn conversational AI for literary analysis — themes, comparisons, reading recommendations |
| **Marketplace** | Browse and list used books with condition ratings and pricing |
| **Profiles** | Track reading goals, earn bibliophile ranks, view genre breakdown |

---

## Architecture

```
App.tsx (Tab Navigation + Auth)
├── BookSearch       →  Gemini + Search Grounding  →  Google Books API (covers)
├── Marketplace      →  Local state (listings)
├── BookAnalyzer     →  Gemini Vision (image analysis)
├── ChatBot (Sage)   →  Gemini Chat (multi-turn)
├── ProfileView      →  Local state (reading stats)
└── LoginView        →  Google Identity Services
         │
    geminiService.ts  ←  Central AI layer (@google/genai SDK)
```

All AI features route through [`geminiService.ts`](./services/geminiService.ts), which wraps the `@google/genai` SDK and handles:
- Search with grounding (book lookup)
- Structured output with JSON schema (book analysis)
- Multi-turn chat sessions (Lumina Sage)
- Source extraction from grounding metadata

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript |
| **Styling** | Tailwind CSS, Lucide Icons |
| **AI** | Google Gemini API (`@google/genai`), `gemini-3-flash-preview` |
| **Data** | Google Search Grounding (live web data), Google Books API (covers) |
| **Auth** | Google Identity Services (OAuth) |
| **Build** | Vite 6, TypeScript |

---

## Setup

```bash
git clone https://github.com/Aryan-del-07/Lumina_AI.git
cd Lumina_AI

npm install

# Set your Gemini API key (get one at https://aistudio.google.com)
export API_KEY='your_gemini_api_key'

npm run dev
```

> Detailed setup → [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)

---

## Current Status

- ✅ All 5 features implemented and functional
- ✅ Gemini Search Grounding working with source citations
- ✅ Cover analysis with condition assessment and price suggestion
- ✅ Multi-turn chat with literary analysis capability
- ⚠️ Client-side only — no persistent backend or database (marketplace listings are in-memory)
- ⚠️ Requires a Gemini API key to run

### Possible Extensions
- Persistent backend for marketplace listings
- User accounts with saved libraries
- Book trading / swap functionality
- Reading list sharing

---

## License

MIT