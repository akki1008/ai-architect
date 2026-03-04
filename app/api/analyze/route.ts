import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { AnalyzeRequest, AnalyzeResponse, ProjectBlueprint, ScaleCostBreakdown, MODEL_PRICING } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  // Prevent automatic retries that can hammer the API and trigger repeated 429s
  maxRetries: 0,
});

// ============================================================
// REAL COST CALCULATION ENGINE
// Formula: (requests/month * tokens/request / 1000) * price_per_1k_tokens
// ============================================================
function calculateCost(
  users: number,
  model: string = 'gpt-4o-mini',
  requestsPerUserPerMonth: number = 30,
  tokensPerRequest: number = 1500
): ScaleCostBreakdown {
  const pricePerThousandTokens = MODEL_PRICING[model] ?? MODEL_PRICING['gpt-4o-mini'];
  const totalRequests = users * requestsPerUserPerMonth;

  // Cap tokens per request to below 200k as requested (use 190k if ever exceeded)
  const cappedTokens = Math.min(tokensPerRequest, 190000);

  const llmCost = (totalRequests * cappedTokens / 1000) * pricePerThousandTokens;

  // Updated scaling thresholds per guidance
  const infraCost = users < 1000 ? 0 : users < 10000 ? 20 : 100;
  const dbCost = users < 5000 ? 0 : users < 20000 ? 25 : 100;

  const total = llmCost + infraCost + dbCost;

  return {
    users,
    llmCost: llmCost.toFixed(2),
    infraCost,
    dbCost,
    total: total.toFixed(2),
  };
}

// ============================================================
// DEMO BLUEPRINT — Used when OpenAI quota is exceeded
// ============================================================
function getDemoBlueprint(description: string): ProjectBlueprint {
  // Dynamic demo blueprint that adapts to the idea text (so different inputs get different outputs)
  const text = description.toLowerCase();

  const isEcom = /e-?commerce|store|shop|cart|checkout|payments|stripe/.test(text);
  const isDelivery = /delivery|logistics|courier|rider|food/.test(text);
  const isChat = /chat|chatbot|message|messaging|support/.test(text);
  const isSaaS = /saas|subscription|dashboard|analytics|b2b/.test(text);
  const isPortfolio = /portfolio|blog|cms|content/.test(text);
  const isMarketplace = /marketplace|buyer|seller|listings|orders/.test(text);
  const isMobile = /mobile|android|ios|react native|flutter/.test(text);

  const frontend =
    isMobile
      ? 'React Native (Expo) or Flutter — build for iOS and Android with one codebase.'
      : 'Next.js + Tailwind CSS — fast, scalable UI with server-side rendering.';

  const backend =
    isEcom || isDelivery || isMarketplace
      ? 'Supabase (Postgres, Auth, Realtime) + Next.js API Routes for business logic.'
      : isChat
      ? 'Supabase for session data + pgvector (vector search) + Next.js API Routes for chat orchestration.'
      : 'Supabase + Next.js API Routes — simple, fast, and cost-effective.';

  const ai_components =
    isChat
      ? 'OpenAI GPT-4o-mini for support/chat + embeddings (text-embedding-3-small) stored in pgvector.'
      : isEcom || isMarketplace
      ? 'GPT-4o-mini for product descriptions, search assistance, and personalized recommendations.'
      : isDelivery
      ? 'GPT-4o-mini for customer QA + route/ETA explanation; optional Vision for menu images.'
      : 'GPT-4o-mini for content generation, summaries, and assistants tailored to your domain.';

  const integrations = [
    isEcom || isMarketplace || isSaaS ? 'Stripe for payments' : null,
    isDelivery ? 'Google Maps API for geocoding & route visualization' : null,
    'Supabase Auth for login',
    'Twilio/Email for notifications',
    'Vercel for deployment',
  ].filter(Boolean).join(', ');

  const tools: { category: string; name: string; reason: string; alternatives: string[] }[] = [
    {
      category: 'LLM',
      name: 'OpenAI GPT-4o-mini',
      reason: 'High quality at low cost for most tasks. Great default for production.',
      alternatives: ['Anthropic Claude 3 Haiku', 'Google Gemini Flash'],
    },
    {
      category: 'Database',
      name: 'Supabase (Postgres)',
      reason: 'Auth + storage + realtime built-in; ideal for fast iteration.',
      alternatives: ['Firebase', 'PlanetScale'],
    },
    ...(isChat
      ? [{
          category: 'Vector Store',
          name: 'pgvector (Postgres)',
          reason: 'Simple and cheap vector search embedded in your DB.',
          alternatives: ['Pinecone', 'Weaviate'],
        }] : []),
    {
      category: 'Backend',
      name: 'Next.js API Routes',
      reason: 'Keep frontend and backend in one codebase; easy to deploy to Vercel.',
      alternatives: ['Express.js', 'FastAPI (Python)'],
    },
    {
      category: 'Deployment',
      name: 'Vercel',
      reason: 'Best developer experience for Next.js; autoscaling and preview deployments.',
      alternatives: ['Railway', 'Render'],
    },
    ...(isEcom || isMarketplace || isSaaS
      ? [{
          category: 'Payments',
          name: 'Stripe',
          reason: 'Battle-tested payments with subscriptions and invoicing.',
          alternatives: ['Razorpay', 'PayPal'],
        }] : []),
    ...(isDelivery
      ? [{
          category: 'Maps',
          name: 'Google Maps Platform',
          reason: 'Reliable geocoding, directions, and distance matrix services.',
          alternatives: ['Mapbox'],
        }] : []),
  ];

  const summaryBase =
    isEcom ? 'An e-commerce platform with modern storefront, secure checkout, and personalized recommendations.'
    : isMarketplace ? 'A marketplace connecting buyers and sellers with listings, search, and secure payments.'
    : isDelivery ? 'A delivery platform with real-time order tracking, route visualization, and customer updates.'
    : isChat ? 'A conversational system with AI-powered support, knowledge retrieval, and chat analytics.'
    : isSaaS ? 'A B2B SaaS with subscriptions, dashboards, and automated workflows.'
    : isPortfolio ? 'A content-centric site with a CMS, SEO-friendly blog, and media management.'
    : 'A modern web application with a clean architecture that scales from MVP to production.';

  const lowScale = calculateCost(100);
  const highScale = calculateCost(10000);

  return {
    summary: `${summaryBase} (Demo fallback) • Idea: "${description}"`,
    complexity: {
      level: isPortfolio ? 'Easy' : isSaaS || isMarketplace || isDelivery ? 'Medium' : 'Medium',
      reason: isPortfolio
        ? 'Static pages + CMS are straightforward. Complexity grows with integrations and auth.'
        : 'Multiple moving parts (auth, data, AI, integrations) but all feasible with managed services.',
      estimated_time: isPortfolio ? '2-4 weeks' : isSaaS || isMarketplace || isDelivery ? '6-12 weeks' : '4-8 weeks',
    },
    architecture: {
      frontend,
      backend,
      ai_components,
      integrations,
    },
    tools,
    cost_estimate: {
      low_scale: lowScale,
      high_scale: highScale,
      notes: 'Calculated with 30 requests/user/month and 1,500 tokens/request (capped <= 190k), using GPT-4o-mini pricing ($0.0003/1K tokens). Infra costs scale at 1K and 10K users; DB at 5K and 20K.',
    },
    roadmap: [
      'Step 1: Define schema and auth flows (Supabase) • Set up projects and environments',
      'Step 2: Scaffold UI (Next.js + Tailwind) • Build core pages and navigation',
      isEcom || isMarketplace ? 'Step 3: Implement products/listings • Add search and filters • Integrate Stripe'
        : isDelivery ? 'Step 3: Implement orders • Geocoding • Route visualization'
        : isChat ? 'Step 3: Implement chat flows • pgvector embeddings • tool-calling orchestration'
        : 'Step 3: Implement core features • Data CRUD • Basic automations',
      'Step 4: Integrate AI (LLM prompts, safety, logging) • Optimize latency and costs',
      'Step 5: Add notifications (email/SMS/push) • Activity logs • Admin tools',
      'Step 6: Ship to Vercel • Set up monitoring • Collect feedback and iterate',
    ],
  };
}

// ============================================================
// THE MASTER PROMPT — Core of the Decision Engine
// ============================================================
const MASTER_PROMPT = `You are an expert AI solutions architect.

A user will describe a product idea. Your job is to convert it into a structured execution plan.

Return response ONLY in JSON with the following structure:

{
  "summary": "A clear, simple 2-3 sentence summary of what the product does and who it's for. No jargon.",
  "complexity": {
    "level": "Easy | Medium | Hard",
    "reason": "A simple, 1-2 sentence explanation of why this complexity level was chosen.",
    "estimated_time": "e.g. 2-4 weeks, 2-3 months"
  },
  "architecture": {
    "frontend": "What technology to use for the user interface and why, in simple terms.",
    "backend": "What technology to use for the server/API and why, in simple terms.",
    "ai_components": "What AI tools or models are needed and what they will do.",
    "integrations": "What third-party services or APIs will be needed (payments, maps, email, etc.)."
  },
  "tools": [
    {
      "category": "LLM | Backend | Database | Deployment | Authentication | Payments | Other",
      "name": "The specific tool or service recommended",
      "reason": "A simple, 1-2 sentence explanation of why this tool is the best choice.",
      "alternatives": ["Alternative 1", "Alternative 2"]
    }
  ],
  "roadmap": [
    "Step 1: ...",
    "Step 2: ...",
    "Step 3: ...",
    "Step 4: ...",
    "Step 5: ..."
  ]
}

IMPORTANT RULES:
- Keep ALL explanations simple enough for a non-technical person to understand.
- Avoid technical jargon. If you must use a technical term, explain it in plain English.
- Be practical and realistic about time estimates.
- The tools array should have 4-6 entries covering the most important categories.
- The roadmap should have 5-8 actionable steps.
- Do NOT include cost_estimate in your response — it will be calculated separately.
- Return ONLY valid JSON. No markdown, no code blocks, no extra text.`;

export async function POST(request: NextRequest): Promise<NextResponse<AnalyzeResponse>> {
  // Parse body ONCE at the top so it's available in the catch block for demo mode
  let projectDescription = '';
  try {
    const body: AnalyzeRequest = await request.json();
    projectDescription = body.projectDescription || '';

    // Validate input
    if (!projectDescription || projectDescription.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please provide a more detailed project description (at least 10 characters).' },
        { status: 400 }
      );
    }

    if (projectDescription.trim().length > 2000) {
      return NextResponse.json(
        { success: false, error: 'Project description is too long. Please keep it under 2000 characters.' },
        { status: 400 }
      );
    }

    // Check for OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'OpenAI API key is not configured. Please add OPENAI_API_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    // Call OpenAI with the master prompt (using gpt-4o-mini for cost efficiency)
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: MASTER_PROMPT },
        { role: 'user', content: `Here is my product idea:\n\n${projectDescription.trim()}` },
      ],
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: 'json_object' },
    });

    const rawContent = completion.choices[0]?.message?.content;

    if (!rawContent) {
      return NextResponse.json(
        { success: false, error: 'The AI returned an empty response. Please try again.' },
        { status: 500 }
      );
    }

    // Parse the JSON response
    let blueprint: Partial<ProjectBlueprint>;
    try {
      blueprint = JSON.parse(rawContent);
    } catch {
      return NextResponse.json(
        { success: false, error: 'Failed to parse the AI response. Please try again.' },
        { status: 500 }
      );
    }

    // Basic validation
    if (!blueprint.summary || !blueprint.complexity || !blueprint.tools || !blueprint.roadmap) {
      return NextResponse.json(
        { success: false, error: 'The AI response was incomplete. Please try again with a more detailed description.' },
        { status: 500 }
      );
    }

    // Inject REAL cost calculations (not from the LLM — calculated server-side)
    const lowScale = calculateCost(100);
    const highScale = calculateCost(10000);

    blueprint.cost_estimate = {
      low_scale: lowScale,
      high_scale: highScale,
      notes: 'Costs are calculated based on 30 AI requests per user per month, 1,500 tokens per request, using GPT-4o-mini pricing ($0.0003/1K tokens). Infrastructure and database costs scale at 1K and 5K users respectively.',
    };

    return NextResponse.json({ success: true, blueprint: blueprint as ProjectBlueprint });

  } catch (error) {
    console.error('Analysis API error:', error);

    // Handle OpenAI-specific errors
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        return NextResponse.json(
          { success: false, error: 'OpenAI API key is invalid or not configured. Please add a valid OPENAI_API_KEY to your .env.local file and restart the server.' },
          { status: 500 }
        );
      }
      if (error.status === 429 || error.code === 'insufficient_quota') {
        // Return a demo blueprint so the user can see the full UI working
        console.log('OpenAI quota exceeded — returning demo blueprint');
        return NextResponse.json({
          success: true,
          blueprint: getDemoBlueprint(projectDescription || 'your project'),
          isDemo: true,
        });
      }
      if (error.status === 503) {
        return NextResponse.json(
          { success: false, error: 'OpenAI service is temporarily unavailable. Please try again in a few minutes.' },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}