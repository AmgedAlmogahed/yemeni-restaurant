'use client';

import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';

export default function CookiePolicyPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-cream-light p-8 sm:p-12 rounded-2xl border border-sand/40 shadow-sm space-y-6 text-charcoal text-sm leading-relaxed">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-burgundy">Cookiebeleid</h1>
          <p className="text-xs text-charcoal/60">Laatst bijgewerkt: juli 2026</p>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">1. Wat zijn cookies?</h2>
            <p>
              Cookies zijn kleine tekstbestanden die bij het bezoeken van een website op uw computer, tablet of smartphone worden opgeslagen.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">2. Functionele cookies</h2>
            <p>
              Deze website gebruikt uitsluitend noodzakelijke functionele cookies om de gekozen taal (Nederlands, Engels, Arabisch) en uw voorkeuren voor vestiging en menukaart te onthouden. Deze cookies slaan geen persoonlijke identificeerbare informatie op.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">3. Embedded Google Maps Kaarten</h2>
            <p>
              Op onze vestigingspagina’s tonen wij interactieve kaarten via Google Maps. Deze externe diensten worden pas geladen nadat u hier expliciet toestemming voor heeft gegeven.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">4. Cookies beheren of verwijderen</h2>
            <p>
              U kunt cookies op elk moment verwijderen of weigeren via de instellingen van uw internetbrowser.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
