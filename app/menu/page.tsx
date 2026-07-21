import { Metadata } from 'next';
import { MenuClient } from '@/components/menu/menu-client';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';

export const metadata: Metadata = {
  title: 'Menukaart | Yemeni Restaurant Scheveningen & Rotterdam',
  description: 'Bekijk de authentieke Jemenitische menukaart van Yemeni Restaurant. Van trage gegaarde Mandi lamsvlees en kip tot zinderende Fahsa stoofpotten en tandoor Rashoosh brood.',
  openGraph: {
    title: 'Menukaart | Yemeni Restaurant Scheveningen & Rotterdam',
    description: 'Authentieke Jemenitische menukaart met Mandi, Fahsa, Saltah, Rashoosh brood en Shai Adani thee.',
  }
};

export default function MenuPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <MenuClient />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
