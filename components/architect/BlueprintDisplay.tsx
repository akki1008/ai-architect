'use client';

import { useState } from 'react';
import {
  RotateCcw, Brain, Layers, Map,
  Wrench, CheckCircle2, Clock, TrendingUp, ChevronRight,
  Cpu, Globe, Database, Server, Zap, Download,
} from 'lucide-react';
import { ProjectBlueprint } from '@/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import CostEstimateCard from '@/components/architect/CostEstimateCard';
import { cn } from '@/lib/utils';

interface BlueprintDisplayProps {
  blueprint: ProjectBlueprint;
  onReset: () => void;
}

function ComplexityBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    Easy: 'bg-green-500/10 text-green-400 border-green-500/30',
    Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    Hard: 'bg-red-500/10 text-red-400 border-red-500/30',
  };
  return (
    <span className={cn('px-3 py-1 rounded-full text-sm font-bold border', styles[level] || styles['Medium'])}>
      {level}
    </span>
  );
}

function ComplexityBar({ level }: { level: string }) {
  const widths: Record<string, string> = { Easy: 'w-1/3', Medium: 'w-2/3', Hard: 'w-full' };
  const colors: Record<string, string> = { Easy: 'bg-green-500', Medium: 'bg-yellow-500', Hard: 'bg-red-500' };
  return (
    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
      <div className={cn('h-full rounded-full transition-all duration-1000', widths[level] || 'w-2/3', colors[level] || 'bg-yellow-500')} />
    </div>
  );
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('llm') || lower.includes('ai')) return Cpu;
  if (lower.includes('database') || lower.includes('db')) return Database;
  if (lower.includes('deploy') || lower.includes('hosting')) return Globe;
  if (lower.includes('backend') || lower.includes('api')) return Server;
  return Wrench;
}

export default function BlueprintDisplay({ blueprint, onReset }: BlueprintDisplayProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCode = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/execute/generate-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blueprint }),
      });
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'project-starter.zip';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Your Project Blueprint</h1>
          <p className="text-gray-400 text-sm mt-1">AI-generated plan based on your description</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDownloadCode}
            isLoading={isDownloading}
          >
            <Download className="w-4 h-4" />
            Download Starter Kit
          </Button>
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="w-4 h-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Card 1: Project Summary */}
      <Card variant="highlighted">
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <Brain className="w-5 h-5 text-indigo-400" />
            <CardTitle>Project Summary</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 leading-relaxed text-base">{blueprint.summary}</p>
        </CardContent>
      </Card>

      {/* Card 2: Complexity + Time */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-5 h-5 text-yellow-400" />
            <CardTitle>Complexity & Timeline</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="sm:col-span-1">
              <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Difficulty Level</p>
              <ComplexityBadge level={blueprint.complexity.level} />
              <div className="mt-3">
                <ComplexityBar level={blueprint.complexity.level} />
              </div>
            </div>
            <div className="sm:col-span-1">
              <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Estimated Time</p>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-white font-bold text-lg">{blueprint.complexity.estimated_time}</span>
              </div>
            </div>
            <div className="sm:col-span-1">
              <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Why This Complexity</p>
              <p className="text-gray-300 text-sm leading-relaxed">{blueprint.complexity.reason}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 3: Architecture */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-5 h-5 text-purple-400" />
            <CardTitle>Recommended Architecture</CardTitle>
            <CardDescription>How your product will be built</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Frontend', value: blueprint.architecture.frontend, icon: Globe, color: 'text-blue-400', bg: 'bg-blue-400/10' },
              { label: 'Backend', value: blueprint.architecture.backend, icon: Server, color: 'text-green-400', bg: 'bg-green-400/10' },
              { label: 'AI Components', value: blueprint.architecture.ai_components, icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-400/10' },
              { label: 'Integrations', value: blueprint.architecture.integrations, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50 border border-gray-700/50">
                <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-gray-200 text-sm leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Card 4: Recommended Stack */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <Wrench className="w-5 h-5 text-orange-400" />
            <CardTitle>Recommended Tool Stack</CardTitle>
            <CardDescription>Best tools for each part of your project</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {blueprint.tools.map((tool) => {
              const Icon = getCategoryIcon(tool.category);
              return (
                <div key={tool.category} className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-600/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge variant="info" className="text-xs">{tool.category}</Badge>
                        <span className="text-white font-bold text-sm">{tool.name}</span>
                      </div>
                      <p className="text-gray-300 text-sm mb-2 leading-relaxed">{tool.reason}</p>
                      {tool.alternatives.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs text-gray-500">Alternatives:</span>
                          {tool.alternatives.map((alt) => (
                            <span key={alt} className="px-2 py-0.5 rounded text-xs bg-gray-700 text-gray-400">{alt}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Card 5: Interactive Cost Estimate with real calculation engine */}
      <CostEstimateCard
        initialLowScale={blueprint.cost_estimate.low_scale}
        initialHighScale={blueprint.cost_estimate.high_scale}
        notes={blueprint.cost_estimate.notes}
      />

      {/* Card 6: Step-by-Step Roadmap */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <Map className="w-5 h-5 text-cyan-400" />
            <CardTitle>Step-by-Step Build Plan</CardTitle>
            <CardDescription>Your execution roadmap from idea to launch</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {blueprint.roadmap.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                  <span className="text-xs font-bold text-indigo-400">{index + 1}</span>
                </div>
                <div className="flex-1 pt-0.5">
                  <p className="text-gray-200 text-sm leading-relaxed">{step}</p>
                </div>
                {index < blueprint.roadmap.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5 hidden sm:block" />
                )}
              </li>
            ))}
          </ol>
          <div className="mt-6 pt-4 border-t border-gray-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <p className="text-gray-400 text-sm">
              {blueprint.roadmap.length} steps to launch your product
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Bottom CTA */}
      <div className="text-center py-4">
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw className="w-4 h-4" />
          Analyze Another Project
        </Button>
      </div>
    </div>
  );
}