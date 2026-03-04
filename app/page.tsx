import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import PricingSection from '@/components/landing/PricingSection';
import CTASection from '@/components/landing/CTASection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
      <footer className="border-t border-gray-800 py-8 px-4 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} AI Project Architect. Built for builders.
        </p>
      </footer>
    </div>
  );
}
