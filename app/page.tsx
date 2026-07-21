'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { HeroSection } from '@/components/home/hero-section';
import { SignatureDishes } from '@/components/home/signature-dishes';
import { OurStoryPreview } from '@/components/home/our-story-preview';
import { LocationsPreview } from '@/components/home/locations-preview';
import { HospitalitySection } from '@/components/home/hospitality-section';
import { SocialProof } from '@/components/home/social-proof';
import { ClosingCta } from '@/components/home/closing-cta';
import { LanguageProvider } from '@/lib/i18n/language-context';
import { LocationGate } from '@/components/home/location-gate';

export default function HomePage() {
  const [selectedBranch, setSelectedBranch] = useState<'scheveningen' | 'rotterdam' | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Read saved selection from localStorage
    const saved = localStorage.getItem('yemeni_branch') as 'scheveningen' | 'rotterdam' | null;
    if (saved && (saved === 'scheveningen' || saved === 'rotterdam')) {
      setSelectedBranch(saved);
    }
    setIsLoaded(true);
  }, []);

  const handleSelectBranch = (branch: 'scheveningen' | 'rotterdam') => {
    setSelectedBranch(branch);
    localStorage.setItem('yemeni_branch', branch);
  };

  if (!isLoaded) {
    // Return a clean loading screen with the branding color
    return <div className="min-h-screen bg-charcoal" />;
  }

  if (!selectedBranch) {
    return (
      <LanguageProvider>
        <LocationGate onSelect={handleSelectBranch} />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <HeroSection initialBranch={selectedBranch} onBranchChange={handleSelectBranch} />
        <SignatureDishes />
        <OurStoryPreview />
        <LocationsPreview />
        <HospitalitySection />
        <SocialProof />
        <ClosingCta />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}

