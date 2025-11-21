import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import ProblemStatement from '@/components/ProblemStatement';
import WhatWeDo from '@/components/WhatWeDo';
import IndiaAdvantage from '@/components/IndiaAdvantage';
import PlatformPreview from '@/components/PlatformPreview';
import CustomerProof from '@/components/CustomerProof';
import PricingTeaser from '@/components/PricingTeaser';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <SocialProof />
      <ProblemStatement />
      <WhatWeDo />
      <IndiaAdvantage />
      <PlatformPreview />
      <CustomerProof />
      <PricingTeaser />
      <FinalCTA />
      <Footer />
    </main>
  );
}
