# FinPath — Personalized Financial Literacy Platform

> **Hackonomics 2026 Submission**
> Turn financial confusion into confident action.

## What It Does

FinPath builds a **personalized financial learning roadmap** based on your age, income, goals, and current knowledge level — powered by Claude AI. It includes:

- 🗺️ **AI-Generated Roadmap** — 5 modules tailored to your exact profile
- 📖 **Interactive Lessons** — Plain-English explanations with real examples
- 🎮 **Real-World Simulations** — Make decisions, see projected outcomes
- 🤖 **AI Coach** — Context-aware chat coach available on every page
- 📊 **Confidence Score** — Visual progress tracking across your journey

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, Tailwind CSS, Framer Motion |
| Backend | Next.js API Routes (Node.js) |
| Database | JSON file (zero-config, deploy-ready) |
| AI | Anthropic Claude API (claude-haiku-4-5) |
| Auth | bcryptjs + JWT (7-day expiry) |
| Charts | Inline SVG (no external dependency) |
| Deploy | Vercel (one command) |

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/YOUR_USERNAME/finpath
cd finpath
npm install

# 2. Set up environment
cp .env.example .env.local
# Edit .env.local with your ANTHROPIC_API_KEY and JWT_SECRET

# 3. Run
npm run dev
# Open http://localhost:3000
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel
# Set ANTHROPIC_API_KEY and JWT_SECRET in Vercel dashboard → Settings → Environment Variables
```

## Project Structure

```
finpath/
├── app/
│   ├── page.tsx              # Landing page
│   ├── signup/page.tsx       # Registration
│   ├── login/page.tsx        # Authentication
│   ├── onboarding/page.tsx   # 3-step profile quiz
│   ├── dashboard/page.tsx    # Roadmap + score
│   ├── lesson/page.tsx       # Individual lesson view
│   ├── simulation/page.tsx   # Decision simulations
│   └── api/
│       ├── signup/route.ts   # POST /api/signup
│       ├── login/route.ts    # POST /api/login
│       ├── roadmap/route.ts  # POST /api/roadmap (Claude AI)
│       └── chat/route.ts     # POST /api/chat (Claude AI)
├── components/
│   ├── Nav.tsx               # Sticky navigation bar
│   └── Coach.tsx             # Floating AI coach widget
├── lib/
│   ├── db.ts                 # JSON file database helpers
│   ├── auth.ts               # JWT sign/verify (7-day expiry)
│   └── roadmapFallback.ts    # Offline lesson content (4 goals × 5 modules)
├── data/
│   └── users.json            # User database (auto-created)
└── public/                   # Static assets
```

## Judging Criteria Alignment

| Criterion | How FinPath Addresses It |
|---|---|
| **Relevancy** | Directly teaches financial literacy through personalized, goal-specific content |
| **Technical Execution** | Full-stack Next.js app, real AI integration, JWT auth, graceful API fallback |
| **Presentation** | Polished UI with animations, score ring, progress tracking, responsive design |
| **Impact** | Targets ages 16–30 with no financial education; scalable to schools & nonprofits |
| **Innovation** | AI-personalized roadmap + simulation-based learning is unique in this space |

## Bug Fixes from Original Design

10 bugs were identified and fixed before submission:

1. Roadmap API ignored all user inputs — prompt now injects age/income/goal/level
2. JSON.parse crash on Claude markdown fences — cleaned before parsing
3. JWT had no expiry — fixed to 7-day tokens
4. Login always routed to onboarding — now checks for existing roadmap
5. Only one hardcoded simulation scenario — 3 real scenarios with chart data
6. Outdated Claude model string — updated to claude-haiku-4-5-20251001
7. AI Coach had no system prompt or user context — fully contextualized
8. Signup had zero validation — email, password length, confirmation check
9. API routes didn't validate request bodies — all routes now validate
10. Missing Content-Type headers on all fetch calls — fixed throughout
