import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-600/10 rounded-3xl blur-3xl" />
          <div className="relative bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-3xl p-12">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Ready to Build Smarter?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of developers and founders who use AI Project Architect to go from idea to deployed product faster than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/architect">
                <Button size="lg" className="w-full sm:w-auto">
                  <Zap className="w-5 h-5" />
                  Start for Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="#pricing">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  View Pricing
                </Button>
              </Link>
            </div>
            <p className="text-gray-500 text-sm mt-6">
              No credit card required. 5 free analyses per month.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}