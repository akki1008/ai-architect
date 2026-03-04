import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const exampleProjects = [
  'A SaaS app with user authentication and payments',
  'A food delivery app with AI chatbot and recommendations',
  'A portfolio website with a blog and CMS',
  'An e-commerce store with inventory management',
  'A real-time chat application with AI moderation',
];

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden animated-gradient grid-pattern">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-5xl mx-auto text-center">
        <Badge variant="pro" className="mb-6 text-sm px-4 py-1.5">
          <Zap className="w-3.5 h-3.5" />
          AI-Powered Project Architecture
        </Badge>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Stop Researching.<br />
          <span className="gradient-text">Start Building.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Describe your project in plain English. Get an instant AI-powered blueprint with the best tools, cost estimates, and one-click setup. Go from idea to running code in minutes, not weeks.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/architect">
            <Button size="lg" className="w-full sm:w-auto">
              <Zap className="w-5 h-5" />
              Architect My Project — Free
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              See How It Works
            </Button>
          </Link>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Try it with projects like...</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {exampleProjects.map((project) => (
              <Link key={project} href={`/architect?q=${encodeURIComponent(project)}`}>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs text-gray-400 bg-gray-800/50 border border-gray-700/50 hover:border-indigo-500/50 hover:text-indigo-400 transition-all cursor-pointer">
                  {project}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}