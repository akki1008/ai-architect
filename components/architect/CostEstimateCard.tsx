'use client';

import { useState, useMemo } from 'react';
import { DollarSign, Users, Cpu, Server, Database, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { MODEL_PRICING } from '@/types';

interface ScaleCostBreakdown {
  users: number;
  llmCost: string;
  infraCost: number;
  dbCost: number;
  total: string;
}

interface CostEstimateCardProps {
  initialLowScale: ScaleCostBreakdown;
  initialHighScale: ScaleCostBreakdown;
  notes: string;
}

// Client-side cost calculator (mirrors the server-side formula exactly)
function calculateCost(
  users: number,
  model: string = 'gpt-4o-mini',
  requestsPerUserPerMonth: number = 30,
  tokensPerRequest: number = 1500
): ScaleCostBreakdown {
  const pricePerThousandTokens = MODEL_PRICING[model] ?? 0.0003;
  const totalRequests = users * requestsPerUserPerMonth;
  const llmCost = (totalRequests * tokensPerRequest / 1000) * pricePerThousandTokens;
  const infraCost = users < 1000 ? 0 : users < 5000 ? 20 : 50;
  const dbCost = users < 5000 ? 0 : 25;
  const total = llmCost + infraCost + dbCost;
  return {
    users,
    llmCost: llmCost.toFixed(2),
    infraCost,
    dbCost,
    total: total.toFixed(2),
  };
}

const USER_PRESETS = [100, 500, 1000, 5000, 10000, 50000, 100000];
const MODEL_OPTIONS = [
  { key: 'gpt-4o-mini', label: 'GPT-4o Mini', badge: 'Cheapest' },
  { key: 'gpt-4o', label: 'GPT-4o', badge: 'Most Capable' },
  { key: 'claude-3-haiku', label: 'Claude 3 Haiku', badge: 'Fast' },
  { key: 'claude-3-sonnet', label: 'Claude 3 Sonnet', badge: 'Balanced' },
  { key: 'llama-3-open-source', label: 'Llama 3 (Open Source)', badge: 'Free' },
];

function CostRow({ icon: Icon, label, value, color = 'text-gray-300' }: {
  icon: React.ElementType;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-gray-500" />
        <span className="text-sm text-gray-400">{label}</span>
      </div>
      <span className={`text-sm font-semibold ${color}`}>${value}</span>
    </div>
  );
}

export default function CostEstimateCard({ initialLowScale, initialHighScale, notes }: CostEstimateCardProps) {
  const [users, setUsers] = useState(1000);
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini');

  const cost = useMemo(() => calculateCost(users, selectedModel), [users, selectedModel]);

  const formatUsers = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
    return n.toString();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <DollarSign className="w-5 h-5 text-green-400" />
          <CardTitle>Cost Estimate</CardTitle>
        </div>
        <CardDescription>Real calculation based on actual usage and pricing</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Interactive Controls */}
        <div className="space-y-5 mb-6">
          {/* User Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Expected Monthly Users
              </label>
              <span className="text-white font-bold text-sm bg-indigo-600/20 border border-indigo-500/30 px-2.5 py-0.5 rounded-full">
                {users.toLocaleString()} users
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="100000"
              step="100"
              value={users}
              onChange={(e) => setUsers(Number(e.target.value))}
              className="w-full h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>100</span>
              <span>100K</span>
            </div>
            <div className="flex gap-2 flex-wrap mt-3">
              {[100, 1000, 10000, 50000].map((val) => (
                <button
                  key={val}
                  onClick={() => setUsers(val)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium border transition-all ${
                    users === val
                      ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300'
                      : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {val >= 1000 ? `${val / 1000}K` : val}
                </button>
              ))}
            </div>
          </div>

          {/* Model Selector */}
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Cpu className="w-3.5 h-3.5" />
              AI Model
            </label>
            <div className="flex flex-wrap gap-2">
              {MODEL_OPTIONS.map((model) => (
                <button
                  key={model.key}
                  onClick={() => setSelectedModel(model.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    selectedModel === model.key
                      ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300'
                      : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {model.label}
                  {model.badge && (
                    <span className={`ml-1.5 text-xs ${selectedModel === model.key ? 'text-indigo-400' : 'text-gray-600'}`}>
                      · {model.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Cost Breakdown</span>
            <span className="text-xs text-gray-500">{users.toLocaleString()} users/month</span>
          </div>
          <CostRow
            icon={Cpu}
            label={`LLM Cost (${MODEL_OPTIONS.find(m => m.key === selectedModel)?.label})`}
            value={cost.llmCost}
            color="text-purple-400"
          />
          <CostRow
            icon={Server}
            label="Infrastructure"
            value={cost.infraCost.toFixed(2)}
            color="text-blue-400"
          />
          <CostRow
            icon={Database}
            label="Database"
            value={cost.dbCost.toFixed(2)}
            color="text-cyan-400"
          />
          <div className="flex items-center justify-between pt-3 mt-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-sm font-bold text-white">Total Monthly Cost</span>
            </div>
            <span className="text-xl font-extrabold text-green-400">${cost.total}</span>
          </div>
        </div>

        {/* Quick Reference: Low vs High */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20 text-center">
            <p className="text-xs text-gray-500 mb-1">100 users (Launch)</p>
            <p className="text-lg font-extrabold text-green-400">${initialLowScale.total}/mo</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20 text-center">
            <p className="text-xs text-gray-500 mb-1">10K users (Growth)</p>
            <p className="text-lg font-extrabold text-blue-400">${initialHighScale.total}/mo</p>
          </div>
        </div>

        {/* Notes */}
        <div className="p-3 rounded-lg bg-gray-800/50 border border-gray-700/50">
          <p className="text-gray-400 text-xs leading-relaxed">
            <span className="text-gray-300 font-medium">Formula: </span>
            {notes}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}