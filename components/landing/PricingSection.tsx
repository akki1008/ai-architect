import Link from 'next/link';
import { CheckCircle2, Zap } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const pricingPlans = [
  {
    name: 'Architect',
    price: 'Free',
    period: '',
    description: 'Perfect for exploring and planning your next project.',
    features: [
      '5 project analyses per month',
      'Full project blueprint',
      'Tool stack recommendations',
      'Cost & time estimates',
      'Complexity scoring',
    ],
    cta: 'Get Started Free',
    href: '/architect',
    highlighted: false,
  },
  {
    name: 'Builder',
    price: '$29',
    period: '/month',
    description: 'For founders and developers who are ready to build.',
    features: [
      'Unlimited project analyses',
      'Everything in Architect',
      'One-click Supabase setup',
      'Pre-configured code generation',
      'Save & manage projects',
      'Priority support',
    ],
    cta: 'Start Building',
    href: '/architect',
    highlighted: true,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="pro" className="mb-4">Pricing</Badge>
          <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Start for free. Upgrade when you&apos;re ready to build.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              variant={plan.highlighted ? 'highlighted' : 'default'}
              className="relative flex flex-col"
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="pro" className="px-4 py-1">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && <span className="text-gray-400 text-sm">{plan.period}</span>}
                </div>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={plan.href} className="block">
                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                >
                  {plan.highlighted && <Zap className="w-4 h-4" />}
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
        <p className="text-center text-gray-500 text-sm mt-8">
          No credit card required for the free tier. Cancel anytime.
        </p>
      </div>
    </section>
  );
}