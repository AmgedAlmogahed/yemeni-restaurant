import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Kufi_Arabic } from 'next/font/google';
import './globals.css';
import { JsonLd } from '@/components/seo/json-ld';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const arabicKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-arabic-kufi',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yemeni Restaurant | Authentiek Jemenitisch Restaurant Den Haag & Rotterdam',
  description: 'Authentiek Jemenitisch restaurant in Nederland met vestigingen in Scheveningen / Den Haag en Rotterdam. Geniet van trage gegaarde Mandi, geurige rijst, traditionele stoofpotten en 100% Halal gastvrijheid.',
  keywords: [
    'Yemeni restaurant Rotterdam',
    'Yemeni restaurant Scheveningen',
    'Yemeni restaurant Den Haag',
    'Mandi lamsvlees',
    'Halal restaurant Den Haag',
    'Halal restaurant Rotterdam',
    'Mandi kip',
    'Fahsa stoofpot'
  ],
  openGraph: {
    title: 'Yemeni Restaurant | Authentiek Jemenitisch Restaurant in Nederland',
    description: 'Slow-cooked mandi, geurige rijst, traditionele stoofpotten en royale gastvrijheid in Scheveningen en Rotterdam.',
    images: [{ url: '/images/hero_yemeni_mandi.jpg' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${cormorant.variable} ${jakarta.variable} ${arabicKufi.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="bg-cream text-charcoal font-sans antialiased selection:bg-terracotta selection:text-white" suppressHydrationWarning>
        {/* Skip to Content Link for WCAG Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-terracotta text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg"
        >
          Spring naar hoofdinhoud
        </a>
        {children}
      </body>
    </html>
  );
}
