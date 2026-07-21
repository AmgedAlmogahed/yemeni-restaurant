'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES } from '@/lib/data/restaurant-data';
import { MapPin, Phone, Mail, Clock, Calendar, Send, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

export const ContactClient: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  const [purpose, setPurpose] = useState<string>('question');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [consent, setConsent] = useState<boolean>(false);

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message || !consent) {
      alert('Vul a.u.b. alle verplichte velden in en ga akkoord met de privacyvoorwaarden.');
      return;
    }

    // Direct bookings notice if user selected booking
    if (purpose === 'booking') {
      alert('Voor tafelreserveringen verzoeken wij u vriendelijk gebruik te maken van ons reserveringssysteem voor directe bevestiging.');
      return;
    }

    setStatus('success');
  };

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-burgundy text-cream py-12 md:py-16 px-4 relative overflow-hidden mb-12">
        <YemeniOrnament variant="watermark" size={300} className="absolute right-0 top-0 text-sand opacity-10" />
        <div className="max-w-4xl mx-auto text-center space-y-3 relative z-10">
          <YemeniOrnament variant="divider" size={24} className="text-saffron mx-auto my-0" />
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-sand">
            {tObj({
              nl: 'Contact & Vragen',
              en: 'Contact & Inquiries',
              ar: 'تواصل معنا'
            })}
          </h1>
          <p className="text-sand-light/80 text-sm sm:text-base max-w-xl mx-auto">
            {tObj({
              nl: 'Heeft u vragen over ons menu, catering of speciale evenementen? Neem gerust contact op met onze vestigingen.',
              en: 'Have questions regarding catering, private dining or general inquiries? Reach out to our team.',
              ar: 'هل لديك استفسارات حول القائمة أو الفعاليات؟ يسعدنا تواصلكم معنا.'
            })}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Reservation Direction Notice Box */}
        <div className="bg-amber-50 border-2 border-amber-300 p-6 rounded-2xl mb-12 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 text-amber-900">
            <Info className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div className="text-sm">
              <strong className="block text-amber-950 font-bold mb-0.5">Wilt u een tafel reserveren?</strong>
              <p>Voor directe tafelreserveringen verzoeken wij u gebruik te maken van ons dedicated reserveringsformulier.</p>
            </div>
          </div>
          <Link
            href="/reserve"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Naar Tafel Reserveren</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Branch Contact Cards */}
          <div className="space-y-6">
            <h2 className="font-serif font-bold text-2xl text-burgundy">Onze Vestigingen</h2>

            {/* Scheveningen Card */}
            <div className="bg-cream-light p-6 rounded-2xl border border-sand/40 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-xl text-burgundy">
                  {BRANCHES.scheveningen.name[language] || BRANCHES.scheveningen.name.nl}
                </h3>
                <span className="text-xs bg-terracotta/10 text-terracotta font-bold px-2.5 py-1 rounded-full">
                  Den Haag
                </span>
              </div>
              <p className="text-xs text-charcoal/70 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terracotta" />
                <span>{BRANCHES.scheveningen.address}, {BRANCHES.scheveningen.postalCode} {BRANCHES.scheveningen.cityRegion}</span>
              </p>
              <p className="text-xs text-charcoal/80 flex items-center gap-2">
                <Phone className="w-4 h-4 text-terracotta" />
                <a href={`tel:${BRANCHES.scheveningen.phone.replace(/\s+/g, '')}`} className="font-bold hover:underline">
                  {BRANCHES.scheveningen.phone}
                </a>
              </p>
              <p className="text-xs text-charcoal/80 flex items-center gap-2">
                <Mail className="w-4 h-4 text-saffron" />
                <span>{BRANCHES.scheveningen.email}</span>
              </p>
              <div className="pt-2 border-t border-sand/30 flex items-center justify-between text-xs text-charcoal/70">
                <span>{BRANCHES.scheveningen.openingHours.summary[language] || BRANCHES.scheveningen.openingHours.summary.nl}</span>
                <Link href="/locations/scheveningen" className="text-terracotta font-bold hover:underline">
                  Details →
                </Link>
              </div>
            </div>

            {/* Rotterdam Card */}
            <div className="bg-cream-light p-6 rounded-2xl border border-sand/40 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-xl text-burgundy">
                  {BRANCHES.rotterdam.name[language] || BRANCHES.rotterdam.name.nl}
                </h3>
                <span className="text-xs bg-terracotta/10 text-terracotta font-bold px-2.5 py-1 rounded-full">
                  Rotterdam
                </span>
              </div>
              <p className="text-xs text-charcoal/70 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terracotta" />
                <span>{BRANCHES.rotterdam.address}, {BRANCHES.rotterdam.postalCode} {BRANCHES.rotterdam.cityRegion}</span>
              </p>
              <p className="text-xs text-charcoal/80 flex items-center gap-2">
                <Phone className="w-4 h-4 text-terracotta" />
                <a href={`tel:${BRANCHES.rotterdam.phone.replace(/\s+/g, '')}`} className="font-bold hover:underline">
                  {BRANCHES.rotterdam.phone}
                </a>
              </p>
              <p className="text-xs text-charcoal/80 flex items-center gap-2">
                <Mail className="w-4 h-4 text-saffron" />
                <span>{BRANCHES.rotterdam.email}</span>
              </p>
              <div className="pt-2 border-t border-sand/30 flex items-center justify-between text-xs text-charcoal/70">
                <span>{BRANCHES.rotterdam.openingHours.summary[language] || BRANCHES.rotterdam.openingHours.summary.nl}</span>
                <Link href="/locations/rotterdam" className="text-terracotta font-bold hover:underline">
                  Details →
                </Link>
              </div>
            </div>

          </div>

          {/* General Contact Form */}
          <div className="bg-cream-light p-8 rounded-2xl border border-sand/40 shadow-lg space-y-6">
            <h2 className="font-serif font-bold text-2xl text-burgundy">Algemeen Contactformulier</h2>

            {status === 'success' ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-center space-y-3 text-emerald-900">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="font-serif font-bold text-xl">Bericht Verzonden!</h3>
                <p className="text-xs">Hartelijk dank voor uw bericht. Ons team neemt binnen 24 uur contact met u op.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-semibold"
                >
                  Nieuw Bericht
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-sm text-charcoal">
                
                {/* Purpose Selector */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Onderwerp / Reden van Contact *</label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full bg-cream p-2.5 rounded-xl border border-sand/50 text-xs font-semibold text-charcoal focus:ring-2 focus:ring-terracotta"
                  >
                    <option value="question">Algemene Vraag of Informatie</option>
                    <option value="catering">Catering & Groeps-arrangementen</option>
                    <option value="feedback">Feedback of Ervaring</option>
                    <option value="booking">Tafel Reservering (Gebruik a.u.b. de reserveringspagina)</option>
                  </select>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Naam *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Uw naam"
                    className="w-full bg-cream p-2.5 rounded-xl border border-sand/50 text-xs text-charcoal focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal/70 mb-1">E-mailadres *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="naam@voorbeeld.nl"
                      className="w-full bg-cream p-2.5 rounded-xl border border-sand/50 text-xs text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal/70 mb-1">Telefoonnummer</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+31 6 ..."
                      className="w-full bg-cream p-2.5 rounded-xl border border-sand/50 text-xs text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Bericht *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Schrijf hier uw vraag of bericht..."
                    className="w-full bg-cream p-3 rounded-xl border border-sand/50 text-xs text-charcoal focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                {/* Privacy Consent */}
                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded text-terracotta focus:ring-terracotta"
                  />
                  <label htmlFor="consent" className="text-xs text-charcoal/70 leading-tight">
                    Ik ga akkoord met het verwerken van mijn gegevens conform het <Link href="/privacy" className="text-terracotta underline">privacybeleid</Link>.
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-burgundy hover:bg-coffee text-white py-3 rounded-xl font-bold text-xs shadow transition-all"
                >
                  <Send className="w-4 h-4 text-saffron" />
                  <span>Bericht Verzenden</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
