'use client';

import { useState, useEffect } from 'react';
import { Zap, Lightbulb, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const examplePrompts = [
  'A SaaS app with user authentication, subscription payments, and a dashboard',
  'A food delivery app with AI chatbot and personalized recommendation engine',
  'A real-time collaborative whiteboard tool like Miro',
  'An e-commerce store with AI-powered product search and inventory management',
  'A mobile app backend for a fitness tracker with social features',
  'A multi-tenant CRM with email automation and analytics',
];

interface ProjectInputFormProps {
  onAnalyze: (description: string) => void;
  initialValue?: string;
  isLoading?: boolean;
}

export default function ProjectInputForm({
  onAnalyze,
  initialValue = '',
  isLoading = false,
}: ProjectInputFormProps) {
  const [description, setDescription] = useState(initialValue);
  const [charCount, setCharCount] = useState(initialValue.length);

  useEffect(() => {
    if (initialValue) {
      setDescription(initialValue);
      setCharCount(initialValue.length);
    }
  }, [initialValue]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setDescription(val);
    setCharCount(val.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 10) return;
    onAnalyze(description.trim());
  };

  const handleExampleClick = (prompt: string) => {
    setDescription(prompt);
    setCharCount(prompt.length);
  };

  const isValid = description.trim().length >= 10;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <Badge variant="pro" className="mb-4">
          <Zap className="w-3.5 h-3.5" />
          Decision Engine
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Describe Your Project
        </h1>
        <p className="text-gray-400 text-lg">
          Tell us what you want to build. Be as specific or as vague as you like—our AI will ask the right questions.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={description}
            onChange={handleChange}
            placeholder="e.g. I want to build a food delivery app with an AI chatbot for customer support and a recommendation engine that suggests dishes based on past orders..."
            rows={6}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-5 py-4 text-white placeholder-gray-500 text-base leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            maxLength={2000}
          />
          <div className="absolute bottom-3 right-4 text-xs text-gray-600">
            {charCount}/2000
          </div>
        </div>

        {description.trim().length > 0 && description.trim().length < 10 && (
          <p className="text-yellow-400 text-xs">Please provide a bit more detail (at least 10 characters).</p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isLoading}
          disabled={!isValid || isLoading}
        >
          <Zap className="w-5 h-5" />
          Generate Project Blueprint
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      {/* Example Prompts */}
      <div className="mt-10">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-gray-400 font-medium">Need inspiration? Try one of these:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {examplePrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleExampleClick(prompt)}
              className="text-left px-4 py-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-indigo-500/50 hover:bg-gray-800 text-gray-400 hover:text-gray-200 text-sm transition-all leading-relaxed"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Trust indicators */}
      <div className="mt-10 pt-8 border-t border-gray-800 flex flex-wrap justify-center gap-6 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          Powered by GPT-4 / Claude 3
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          Unbiased recommendations
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
          5 free analyses per month
        </span>
      </div>
    </div>
  );
}