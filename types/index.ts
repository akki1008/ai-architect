// ============================================================
// Core Types — aligned with the Master Prompt JSON schema
// ============================================================

export interface ProjectComplexity {
  level: 'Easy' | 'Medium' | 'Hard';
  reason: string;
  estimated_time: string;
}

export interface ProjectArchitecture {
  frontend: string;
  backend: string;
  ai_components: string;
  integrations: string;
}

export interface ProjectTool {
  category: string; // e.g. "LLM", "Backend", "Database", "Deployment"
  name: string;
  reason: string;
  alternatives: string[];
}

// ============================================================
// Real Cost Calculation Types
// ============================================================

export interface ScaleCostBreakdown {
  users: number;
  llmCost: string;   // e.g. "1.35"
  infraCost: number; // e.g. 0 or 20
  dbCost: number;    // e.g. 0 or 25
  total: string;     // e.g. "1.35"
}

export interface ProjectCostEstimate {
  low_scale: ScaleCostBreakdown;   // 100 users
  high_scale: ScaleCostBreakdown;  // 10,000 users
  notes: string;
  // Legacy fields kept for demo blueprint compatibility
  monthly_low_scale?: string;
  monthly_high_scale?: string;
}

// The full blueprint returned by the AI — matches the master prompt JSON exactly
export interface ProjectBlueprint {
  summary: string;
  complexity: ProjectComplexity;
  architecture: ProjectArchitecture;
  tools: ProjectTool[];
  cost_estimate: ProjectCostEstimate;
  roadmap: string[];
}

// API request/response wrappers
export interface AnalyzeRequest {
  projectDescription: string;
}

export interface AnalyzeResponse {
  success: boolean;
  blueprint?: ProjectBlueprint;
  isDemo?: boolean;
  error?: string;
}

// ============================================================
// Cost Calculator Types (for the interactive slider)
// ============================================================

export const MODEL_PRICING: Record<string, number> = {
  'gpt-4o-mini': 0.0003,
  'gpt-4o': 0.01,
  'claude-3-haiku': 0.00025,
  'claude-3-sonnet': 0.003,
  'llama-3-open-source': 0.0001,
};

export interface CostCalculationParams {
  users: number;
  requestsPerUserPerMonth?: number; // default: 30
  tokensPerRequest?: number;        // default: 1500
  model?: string;                   // default: 'gpt-4o-mini'
}