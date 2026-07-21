'use client';

import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider } from '@/lib/i18n/language-context';

export default function PrivacyPolicyPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-cream-light p-8 sm:p-12 rounded-2xl border border-sand/40 shadow-sm space-y-6 text-charcoal text-sm leading-relaxed">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-burgundy">Privacybeleid</h1>
          <p className="text-xs text-charcoal/60">Laatst bijgewerkt: juli 2026</p>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">1. Algemeen</h2>
            <p>
              Yemeni Restaurant B.V. (gevestigd te Scheveningen en Rotterdam) respecteert uw privacy en behandelt uw persoonsgegevens met uiterste zorgvuldigheid, in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG / GDPR).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">2. Persoonsgegevens die wij verwerken</h2>
            <p>
              Wij verwerken uitsluitend gegevens die u zelf aan ons verstrekt bij het reserveren van een tafel of het invullen van het contactformulier:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Voor- en achternaam</li>
              <li>Telefoonnummer</li>
              <li>E-mailadres</li>
              <li>Reserveringsdetails (datum, tijdstip, aantal personen, dieetwensen)</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">3. Doel van de verwerking</h2>
            <p>
              Uw gegevens worden uitsluitend gebruikt voor het afhandelen van uw tafelreservering, het telefonisch of via WhatsApp bevestigen van de boeking, en het beantwoorden van uw vragen.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">4. Bewaartermijn & Beveiliging</h2>
            <p>
              Wij bewaren uw reserveringsgegevens niet langer dan noodzakelijk voor het uitvoeren van onze dienstverlening. Gegevens worden niet verkocht of gedeeld met derden voor commerciële doeleinden.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif font-bold text-xl text-burgundy">5. Uw rechten</h2>
            <p>
              U heeft te allen tijde recht op inzage, correctie of verwijdering van uw persoonsgegevens. Neem hiervoor rechtstreeks contact op met onze vestigingen via e-mail.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
