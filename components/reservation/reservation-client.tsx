'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES, Branch } from '@/lib/data/restaurant-data';
import { Calendar, Clock, Users, User, Phone, Mail, FileText, CheckCircle2, MessageCircle, MapPin, Sparkles } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

export const ReservationClient: React.FC = () => {
  const { language, t, tObj } = useLanguage();
  const searchParams = useSearchParams();

  const paramBranch = searchParams.get('branch');
  const [selectedBranchOverride, setSelectedBranchOverride] = useState<'scheveningen' | 'rotterdam' | null>(null);

  const branchKey: 'scheveningen' | 'rotterdam' = selectedBranchOverride ?? (paramBranch === 'rotterdam' ? 'rotterdam' : 'scheveningen');
  const setBranchKey = (b: 'scheveningen' | 'rotterdam') => setSelectedBranchOverride(b);

  const [date, setDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState<string>('18:00');
  const [partySize, setPartySize] = useState<number>(2);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedBranch = BRANCHES[branchKey];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !date || !time) {
      alert('Vul a.u.b. alle verplichte velden in (Naam, Telefoon, Datum, Tijd).');
      return;
    }
    setIsConfirmed(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hallo Yemeni Restaurant ${selectedBranch.city},\n\n` +
    `Ik wil graag een tafel reserveren:\n` +
    `• Vestiging: ${selectedBranch.name.nl}\n` +
    `• Datum: ${date}\n` +
    `• Tijdstip: ${time}\n` +
    `• Aantal personen: ${partySize}\n` +
    `• Naam: ${fullName || 'Gast'}\n` +
    `• Telefoon: ${phone}\n` +
    `• Opmerkingen: ${notes || 'Geen'}`
  );

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-burgundy text-cream py-12 md:py-16 px-4 relative overflow-hidden mb-12">
        <YemeniOrnament variant="watermark" size={300} className="absolute right-0 top-0 text-sand opacity-10" />
        <div className="max-w-4xl mx-auto text-center space-y-3 relative z-10">
          <YemeniOrnament variant="divider" size={24} className="text-saffron mx-auto my-0" />
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-sand">
            {tObj({
              nl: 'Tafel Reserveren',
              en: 'Reserve a Table',
              ar: 'حجز طاولة'
            })}
          </h1>
          <p className="text-sand-light/80 text-sm sm:text-base max-w-xl mx-auto">
            {tObj({
              nl: 'Kies uw vestiging en reserveer uw tafel voor een onvergetelijke avond Jemenitische gastvrijheid.',
              en: 'Select your branch and reserve a table for an authentic Yemeni dining experience.',
              ar: 'اختر الفرع واحجز طاولتك لتجربة طعام يمنية أصيلة.'
            })}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {isConfirmed ? (
          /* Confirmation Screen */
          <div className="bg-cream-light p-8 sm:p-12 rounded-2xl border border-sand/40 shadow-xl text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h2 className="font-serif font-bold text-3xl text-burgundy">
              Reservering Aanvraag Ontvangen!
            </h2>

            <div className="bg-cream p-6 rounded-xl border border-sand/40 max-w-md mx-auto text-left space-y-2 text-sm text-charcoal/80">
              <p><strong className="text-burgundy">Vestiging:</strong> {selectedBranch.name.nl}</p>
              <p><strong className="text-burgundy">Datum & Tijd:</strong> {date} om {time} uur</p>
              <p><strong className="text-burgundy">Aantal Personen:</strong> {partySize} personen</p>
              <p><strong className="text-burgundy">Naam:</strong> {fullName}</p>
              <p><strong className="text-burgundy">Telefoon:</strong> {phone}</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl max-w-md mx-auto text-xs text-amber-900 leading-relaxed text-left">
              <strong>Let op:</strong> Uw reserveringsaanvraag is in behandeling. U ontvangt een telefonische of WhatsApp bevestiging van ons team zodra de tafel gereed staat.
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={`https://wa.me/${selectedBranch.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl font-bold text-sm shadow"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Direct Bevestigen via WhatsApp</span>
              </a>

              <button
                onClick={() => setIsConfirmed(false)}
                className="w-full sm:w-auto px-6 py-3 bg-sand/30 hover:bg-sand/50 text-charcoal rounded-xl text-sm font-semibold"
              >
                Nieuwe Reservering
              </button>
            </div>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleFormSubmit} className="bg-cream-light p-6 sm:p-10 rounded-2xl border border-sand/40 shadow-xl space-y-8">
            
            {/* Step 1: Branch Selection */}
            <div className="space-y-3">
              <label className="block font-serif font-bold text-lg text-burgundy">
                1. Kies de Vestiging <span className="text-terracotta">*</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(['scheveningen', 'rotterdam'] as const).map((key) => {
                  const b = BRANCHES[key];
                  const isSelected = branchKey === key;
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setBranchKey(key)}
                      className={`p-4 rounded-xl text-left border transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'border-terracotta bg-terracotta/10 ring-2 ring-terracotta'
                          : 'border-sand/40 hover:bg-sand/10'
                      }`}
                    >
                      <MapPin className={`w-5 h-5 mt-0.5 ${isSelected ? 'text-terracotta' : 'text-coffee'}`} />
                      <div>
                        <p className="font-bold text-sm text-burgundy">{b.name[language] || b.name.nl}</p>
                        <p className="text-xs text-charcoal/70">{b.address}, {b.city}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Date, Time & Guests */}
            <div className="space-y-3">
              <label className="block font-serif font-bold text-lg text-burgundy">
                2. Datum, Tijd & Aantal Personen <span className="text-terracotta">*</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Datum</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm font-medium text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Tijdstip</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm font-medium text-charcoal focus:ring-2 focus:ring-terracotta"
                    >
                      {['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map((tVal) => (
                        <option key={tVal} value={tVal}>{tVal} uur</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Party Size */}
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Aantal Personen</label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm font-medium text-charcoal focus:ring-2 focus:ring-terracotta"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20].map((num) => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Persoon' : 'Personen'}</option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>
            </div>

            {/* Step 3: Contact Info */}
            <div className="space-y-3">
              <label className="block font-serif font-bold text-lg text-burgundy">
                3. Uw Contactgegevens <span className="text-terracotta">*</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Volledige Naam *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="bijv. Sarah de Jong"
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Telefoonnummer *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+31 6 12345678"
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">E-mailadres (optioneel)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-terracotta absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="naam@voorbeeld.nl"
                      className="w-full bg-cream pl-10 pr-3 py-2.5 rounded-xl border border-sand/50 text-sm text-charcoal focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">Bijzondere wensen of allergieën (optioneel)</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="bijv. Hoge kinderstoel gewenst, allergisch voor noten..."
                    className="w-full bg-cream p-3 rounded-xl border border-sand/50 text-sm text-charcoal focus:ring-2 focus:ring-terracotta"
                  />
                </div>

              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto flex-1 bg-terracotta hover:bg-terracotta-hover text-white py-4 rounded-xl font-bold text-base shadow-lg transition-all active:scale-95"
              >
                Aanvraag Reserveren
              </button>

              <a
                href={`https://wa.me/${selectedBranch.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-4 rounded-xl font-bold text-sm shadow transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Snelboeking</span>
              </a>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
