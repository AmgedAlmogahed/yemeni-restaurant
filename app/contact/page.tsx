import { Metadata } from 'next';
import { ContactClient } from '@/components/contact/contact-client';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';

export const metadata: Metadata = {
  title: 'Contact & Vragen | Yemeni Restaurant Scheveningen & Rotterdam',
  description: 'Neem contact op met Yemeni Restaurant in Den Haag/Scheveningen of Rotterdam voor algemene vragen, catering of informatie.',
};

export default function ContactPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <ContactClient />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
