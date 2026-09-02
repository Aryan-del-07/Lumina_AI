<div align="center">

# 📚 Lumina — The Intelligent Book Marketplace

**AI-powered social marketplace for bibliophiles**

[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

Buy, sell, and search books with Google Gemini intelligence, cover analysis, and real-time grounding.

[**Live Demo**](#) · [**Installation Guide**](INSTALLATION_GUIDE.md) · [**Report Bug**](https://github.com/Aryan-del-07/Lumina_AI/issues)

---

</div>

## 🧠 What Makes Lumina Different?

Unlike static book databases, Lumina leverages **Google Search Grounding** via the Gemini API to fetch **real-time 2026 data** — live ratings, original cover verification, and up-to-date summaries. It's not just a marketplace; it's an **AI-powered literary companion**.

## ✨ Features

### 🔍 Lumina Intelligence
Real-time book search powered by Google Search Grounding. Get live ratings, verified summaries, and sourced data — not stale database entries.

### 🛒 Smart Marketplace
Buy and sell used books within a vibrant community. Browse listings with condition ratings, fair pricing, and category filters.

### 📸 AI Book Analyzer
Scan a book cover and let AI identify the title, assess its condition, and suggest a **fair resale price** automatically.

### 🧙 Lumina Sage
A dedicated AI literary guide for deep thematic analysis, reading recommendations, and philosophical discussions about your favorite books.

### 👤 Social Profiles
Track reading goals, earn bibliophile ranks, visualize your genre intelligence radar, and build your literary identity.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    App.tsx (Router)                  │
├──────────┬──────────┬──────────┬──────────┬─────────┤
│ Book     │ Market-  │ Chat     │ Book     │ Profile │
│ Search   │ place    │ Bot      │ Analyzer │ View    │
│          │          │ (Sage)   │          │         │
├──────────┴──────────┴──────────┴──────────┴─────────┤
│              geminiService.ts (AI Layer)             │
│         Google Gemini API + Search Grounding         │
├─────────────────────────────────────────────────────┤
│            Google Identity Services (Auth)           │
└─────────────────────────────────────────────────────┘
```

## 📂 Project Structure

```
Lumina_AI/
├── App.tsx                        # Main app with routing and navigation
├── index.tsx                      # Entry point
├── index.html                     # HTML template
├── types.ts                       # TypeScript interfaces (Book, User, Chat)
├── components/
│   ├── BookSearch.tsx              # AI-powered book search with grounding
│   ├── Marketplace.tsx            # Buy/sell book listings
│   ├── ChatBot.tsx                # Lumina Sage — AI literary companion
│   ├── BookAnalyzer.tsx           # Cover scan → identify → price
│   ├── LoginView.tsx              # Google OAuth login
│   └── ProfileView.tsx            # Reading goals, stats, and ranks
├── services/
│   └── geminiService.ts           # Gemini API integration layer
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite build configuration
└── INSTALLATION_GUIDE.md          # Detailed setup instructions
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Google Gemini API Key** — get one at [Google AI Studio](https://aistudio.google.com/)

### Installation

```bash
# Clone the repository
git clone https://github.com/Aryan-del-07/Lumina_AI.git
cd Lumina_AI

# Install dependencies
npm install

# Set your Gemini API key
export API_KEY='your_gemini_api_key'

# Start the development server
npm run dev
```

> 📖 For detailed setup instructions, see the [Installation Guide](INSTALLATION_GUIDE.md).

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + TypeScript | Component-based UI with type safety |
| **Styling** | Tailwind CSS + Lucide Icons | Utility-first CSS with premium iconography |
| **AI Engine** | Google Gemini API (`@google/genai`) | Intelligent search, analysis, and chat |
| **Data Source** | Google Search Grounding | Real-time book data, ratings, and covers |
| **Auth** | Google Identity Services | Secure OAuth 2.0 authentication |
| **Build Tool** | Vite 6 | Lightning-fast HMR and optimized builds |

## 🎯 Core AI Capabilities

| Feature | Gemini Model | Capability |
|---------|-------------|------------|
| **Book Search** | Gemini + Grounding | Live web search for real-time book data |
| **Book Analyzer** | Gemini Vision | Cover image recognition + condition assessment |
| **Lumina Sage** | Gemini Chat | Multi-turn literary analysis conversations |
| **Price Suggestion** | Gemini | Market-aware resale price recommendations |

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/new-feature`)
3. **Commit** your changes (`git commit -m 'Add new feature'`)
4. **Push** to the branch (`git push origin feature/new-feature`)
5. **Open** a Pull Request

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with 📖 and AI by [Aryan](https://github.com/Aryan-del-07)**

⭐ Star this repo if you love books and AI!

</div>