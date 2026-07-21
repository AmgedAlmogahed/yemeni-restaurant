import { Metadata } from 'next';
import { Suspense } from 'react';
import { ReservationClient } from '@/components/reservation/reservation-client';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';

export const metadata: Metadata = {
  title: 'Tafel Reserveren | Yemeni Restaurant Scheveningen & Rotterdam',
  description: 'Reserveer direct een tafel bij Yemeni Restaurant in Scheveningen / Den Haag of Rotterdam. Snelle online reservering met WhatsApp bevestigingsmogelijkheid.',
};

export default function ReservePage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <Suspense fallback={<div className="pt-32 text-center text-charcoal">Reservering laden...</div>}>
          <ReservationClient />
        </Suspense>
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
