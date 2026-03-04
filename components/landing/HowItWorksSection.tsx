import { Bot, Brain, Rocket } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const steps = [
  {
    step: '01',
    title: 'Describe Your Project',
    description: 'Type what you want to build in plain English. No technical jargon required. "A food delivery app with AI recommendations" is all we need.',
    icon: Bot,
  },
  {
    step: '02',
    title: 'Get Your Blueprint',
    description: 'In seconds, receive a complete project blueprint: architecture breakdown, tool comparisons, cost estimates, and a step-by-step roadmap.',
    icon: Brain,
  },
  {
    step: '03',
    title: 'Execute with One Click',
    description: 'Click "Setup Backend" to provision your database. Click "Generate Code" to download a pre-configured starter kit. Ship faster than ever.',
    icon: Rocket,
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="info" className="mb-4">How It Works</Badge>
          <h2 className="text-4xl font-bold text-white mb-4">From Idea to Running Code in 3 Steps</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We&apos;ve eliminated the research, the configuration, and the guesswork. Just describe what you want to build.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-indigo-500/50 to-transparent z-10 -translate-x-4" />
              )}
              <Card className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">Step {step.step}</span>
                    <h3 className="text-lg font-semibold text-white mt-1 mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}