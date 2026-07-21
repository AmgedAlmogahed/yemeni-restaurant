'use client';

import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LocationsPreview } from '@/components/home/locations-preview';
import { LanguageProvider } from '@/lib/i18n/language-context';

export default function LocationsOverviewPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="pt-20">
        <LocationsPreview />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
