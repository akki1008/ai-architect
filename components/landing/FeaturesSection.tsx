import { Brain, GitBranch, DollarSign, Zap, Clock, Shield } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const features = [
  { icon: Brain, title: 'AI-Powered Analysis', description: 'Describe your project in plain English. Our AI breaks it down into components, estimates complexity, and maps out the full architecture.', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { icon: GitBranch, title: 'Tool Stack Comparison', description: 'Get side-by-side comparisons of the best tools for each part of your project—with pricing, pros, cons, and a clear recommendation.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: DollarSign, title: 'Cost Breakdown', description: "Know exactly what you'll spend before you write a single line of code. Monthly costs, scaling costs, and free tier options—all laid out clearly.", color: 'text-green-400', bg: 'bg-green-400/10' },
  { icon: Zap, title: 'One-Click Execution', description: 'Stop configuring, start building. Provision your backend, generate pre-connected boilerplate code, and deploy—all with a single click.', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: Clock, title: 'Time Estimates', description: 'Get realistic time estimates for each phase of your project, so you can plan your roadmap and set accurate expectations.', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { icon: Shield, title: 'Best Practices Built-In', description: 'Every recommendation and generated code snippet follows modern security and performance best practices, so you start on the right foot.', color: 'text-red-400', bg: 'bg-red-400/10' },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="success" className="mb-4">Features</Badge>
          <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Build Smarter</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The AI Project Architect is more than a recommendation engine. It&apos;s your technical co-founder.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="group hover:border-gray-700 transition-colors">
              <div className={`w-10 h-10 rounded-lg ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}