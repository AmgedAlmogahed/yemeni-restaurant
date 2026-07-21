'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';
import { UtensilsCrossed, Home, ChevronRight } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

export default function NotFound() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-cream min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center space-y-6">
          <YemeniOrnament variant="divider" size={32} className="text-terracotta mx-auto" />
          <h1 className="font-serif font-bold text-6xl text-burgundy">404</h1>
          <h2 className="font-serif font-bold text-2xl text-charcoal">Pagina niet gevonden</h2>
          <p className="text-sm text-charcoal/70 leading-relaxed">
            De pagina die u zoekt bestaat niet meer of is verplaatst. Keer terug naar de homepage of bekijk onze menukaart.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-6 py-3 rounded-xl font-bold text-xs shadow"
            >
              <Home className="w-4 h-4" />
              <span>Naar Homepage</span>
            </Link>

            <Link
              href="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-burgundy hover:bg-coffee text-white px-6 py-3 rounded-xl font-bold text-xs shadow"
            >
              <UtensilsCrossed className="w-4 h-4 text-saffron" />
              <span>Bekijk Menukaart</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
