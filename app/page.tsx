'use client';

import React from 'react';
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

export default function HomePage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <HeroSection />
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
