# AI Project Architect 🚀

> **Turn your idea into an AI-powered product plan in seconds.**

AI Project Architect is a platform that takes your project description in plain English and generates a complete, actionable blueprint — including architecture breakdown, tool stack comparisons, cost estimates, and a step-by-step build roadmap.

## ✨ Features

- **AI-Powered Analysis** — Describe your project, get a complete blueprint instantly
- **Tool Stack Comparison** — Side-by-side comparison of the best tools for each component
- **Cost Estimates** — Monthly costs at launch and at scale
- **Complexity Scoring** — Easy / Medium / Hard with time estimates
- **Step-by-Step Roadmap** — Actionable build plan from idea to launch
- **Download Starter Kit** — Pre-configured Next.js + Supabase boilerplate code

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **AI:** OpenAI GPT-4o
- **Database:** Supabase (optional, for saving projects)
- **Deployment:** Vercel (recommended)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- An OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd ai-project-architect
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

> **Note:** The Supabase variables are optional for the MVP. The core analysis feature works with just the OpenAI key.

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
ai-project-architect/
├── app/
│   ├── api/
│   │   ├── analyze/route.ts          # Decision Engine (OpenAI integration)
│   │   └── execute/
│   │       └── generate-code/route.ts # Code generation & ZIP download
│   ├── architect/page.tsx             # Main app page (input + results)
│   ├── layout.tsx
│   ├── page.tsx                       # Landing page
│   └── globals.css
├── components/
│   ├── architect/
│   │   ├── BlueprintDisplay.tsx       # Output dashboard (6 cards)
│   │   └── ProjectInputForm.tsx       # Project description input
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── PricingSection.tsx
│   │   └── CTASection.tsx
│   ├── layout/
│   │   └── Navbar.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Badge.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                  # Browser Supabase client
│   │   └── server.ts                  # Server Supabase client
│   └── utils.ts
├── types/
│   └── index.ts                       # TypeScript types (matches AI JSON schema)
└── middleware.ts                       # Supabase session refresh
```

## 🧠 The Master Prompt

The core of the platform is the **Decision Engine** in [`app/api/analyze/route.ts`](./app/api/analyze/route.ts). It uses a carefully crafted system prompt to convert any project description into a structured JSON blueprint.

The AI returns:
```json
{
  "summary": "...",
  "complexity": { "level": "Easy|Medium|Hard", "reason": "...", "estimated_time": "..." },
  "architecture": { "frontend": "...", "backend": "...", "ai_components": "...", "integrations": "..." },
  "tools": [{ "category": "...", "name": "...", "reason": "...", "alternatives": ["..."] }],
  "cost_estimate": { "monthly_low_scale": "...", "monthly_high_scale": "...", "notes": "..." },
  "roadmap": ["Step 1...", "Step 2...", "..."]
}
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
npx vercel
```

Add your environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Environment Variables for Production

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | Your OpenAI API key |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Your Supabase anon key |

## 💰 Monetization

- **Free Tier:** 5 project analyses per month
- **Pro Tier ($29/month):** Unlimited analyses + code generation + project saving

## 🗺️ Roadmap

- [ ] User authentication (Supabase Auth)
- [ ] Save and manage project blueprints
- [ ] One-click Supabase backend provisioning
- [ ] Automated Vercel deployment
- [ ] Project history and comparison
- [ ] Team collaboration features
- [ ] Marketplace for project templates

## 📄 License

MIT License — built for builders.

---

*Built with ❤️ using Next.js, Tailwind CSS, and OpenAI GPT-4o*
