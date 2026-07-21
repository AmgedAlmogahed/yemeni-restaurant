'use client';

import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LocationDetailClient } from '@/components/locations/location-detail-client';
import { LanguageProvider } from '@/lib/i18n/language-context';

export default function RotterdamLocationPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <LocationDetailClient branchKey="rotterdam" />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
