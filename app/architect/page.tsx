'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import ProjectInputForm from '@/components/architect/ProjectInputForm';
import BlueprintDisplay from '@/components/architect/BlueprintDisplay';
import { ProjectBlueprint } from '@/types';

function ArchitectPageContent() {
  const searchParams = useSearchParams();
  const [blueprint, setBlueprint] = useState<ProjectBlueprint | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [projectDescription, setProjectDescription] = useState('');

  // Pre-fill from URL query param (from landing page example links)
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setProjectDescription(decodeURIComponent(q));
    }
  }, [searchParams]);

  const handleAnalyze = async (description: string) => {
    setIsLoading(true);
    setError(null);
    setBlueprint(null);
    setProjectDescription(description);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectDescription: description }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze project. Please try again.');
      }

      setBlueprint(data.blueprint);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setBlueprint(null);
    setError(null);
    setProjectDescription('');
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {!blueprint && !isLoading && (
            <ProjectInputForm
              onAnalyze={handleAnalyze}
              initialValue={projectDescription}
              isLoading={isLoading}
            />
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-indigo-600/20 border-t-indigo-600 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-indigo-600/20 animate-pulse" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white mb-2">Architecting Your Project...</h3>
                <p className="text-gray-400 text-sm max-w-md">
                  Our AI is analyzing your requirements, comparing tools, and building your complete project blueprint.
                </p>
              </div>
              <div className="flex flex-col gap-2 text-sm text-gray-500 text-center">
                <p>✓ Analyzing project requirements</p>
                <p>✓ Comparing AI tools and frameworks</p>
                <p>✓ Calculating cost estimates</p>
                <p>✓ Building execution roadmap</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 max-w-lg text-center">
                <h3 className="text-red-400 font-semibold mb-2">Analysis Failed</h3>
                <p className="text-gray-400 text-sm mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="text-indigo-400 hover:text-indigo-300 text-sm underline"
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {blueprint && !isLoading && (
            <BlueprintDisplay
              blueprint={blueprint}
              onReset={handleReset}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default function ArchitectPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-600/20 border-t-indigo-600 animate-spin" />
      </div>
    }>
      <ArchitectPageContent />
    </Suspense>
  );
}