'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES } from '@/lib/data/restaurant-data';
import { Logo } from '@/components/ui/logo';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { MapPin, Globe, CheckCircle2 } from 'lucide-react';

interface LocationGateProps {
  onSelect: (branch: 'scheveningen' | 'rotterdam') => void;
}

export const LocationGate: React.FC<LocationGateProps> = ({ onSelect }) => {
  const { language, setLanguage, tObj } = useLanguage();

  const handleBranchSelect = (branch: 'scheveningen' | 'rotterdam') => {
    onSelect(branch);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal text-cream overflow-y-auto min-h-screen">
      {/* Background Subtle Watermark */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <YemeniOrnament variant="watermark" className="w-[150%] h-[150%] max-w-none text-sand/10 opacity-30 animate-spin-slow" />
      </div>

      {/* Header - Language Switcher */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex justify-end">
        <div className="flex items-center gap-2 bg-charcoal/60 backdrop-blur-md border border-sand/20 rounded-full p-1 shadow-lg">
          <Globe className="w-4 h-4 text-saffron ml-2.5" />
          <button
            onClick={() => setLanguage('nl')}
            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all ${
              language === 'nl' ? 'bg-terracotta text-white' : 'text-sand hover:text-white'
            }`}
          >
            NL
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all ${
              language === 'en' ? 'bg-terracotta text-white' : 'text-sand hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ar')}
            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all ${
              language === 'ar' ? 'bg-terracotta text-white' : 'text-sand hover:text-white'
            }`}
          >
            العربية
          </button>
        </div>
      </header>

      {/* Main Entrance Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-6xl w-full mx-auto px-4 py-8">
        
        {/* Central Logo Panel */}
        <div className="flex flex-col items-center text-center mb-8 transform transition-all duration-1000 animate-fade-in-up">
          <Logo variant="light" size="lg" showText={false} className="mb-4 transform scale-125 hover:scale-130 transition-transform duration-500" />
          
          <h1 className="font-arabic font-bold text-3xl md:text-4xl text-cream tracking-wide mb-1" dir="rtl">
            المطعم اليمني
          </h1>
          <h2 className="font-serif uppercase tracking-[0.2em] text-sm md:text-base font-semibold text-sand mb-4">
            Yemeni Restaurant
          </h2>
          
          <YemeniOrnament variant="divider" size={24} className="text-sand/50" />
          
          <p className="text-cream-light/80 text-sm sm:text-base md:text-lg max-w-xl font-normal leading-relaxed mt-2">
            {tObj({
              nl: 'Kies uw gewenste vestiging om onze menukaart te bekijken of een tafel te reserveren.',
              en: 'Please select your preferred location to view our menu or reserve a table.',
              ar: 'يرجى اختيار الفرع المطلوب لتصفح القائمة أو حجز طاولة.'
            })}
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-2 sm:px-6">
          
          {/* Card 1: Scheveningen */}
          <div
            onClick={() => handleBranchSelect('scheveningen')}
            className="group relative h-[320px] sm:h-[380px] rounded-3xl overflow-hidden border border-sand/20 hover:border-terracotta/50 shadow-2xl hover:shadow-terracotta/10 cursor-pointer transition-all duration-500 transform hover:-translate-y-1.5 flex flex-col justify-end"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/scheveningen_interior.jpg"
                alt="Yemeni Restaurant Scheveningen Interior"
                fill
                priority
                className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-w-768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/75 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end h-full">
              <div className="inline-flex items-center gap-1.5 bg-terracotta/90 border border-sand/30 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase w-fit mb-3 shadow-md">
                <MapPin className="w-3.5 h-3.5" />
                <span>Den Haag</span>
              </div>

              <h3 className="font-serif font-bold text-xl sm:text-2xl text-cream-light mb-4 group-hover:text-white transition-colors">
                Scheveningen / Den Haag
              </h3>

              {/* Features snippet */}
              <ul className="space-y-2 mb-6 text-cream-light/75 text-xs sm:text-sm">
                {BRANCHES.scheveningen.features.slice(0, 2).map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-saffron flex-shrink-0" />
                    <span>{tObj(feat)}</span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <div className="w-full py-3 bg-cream/10 border border-cream/20 rounded-xl text-center font-semibold text-xs sm:text-sm tracking-wide text-cream group-hover:bg-terracotta group-hover:border-terracotta group-hover:text-white transition-all shadow-md group-hover:shadow-lg active:scale-[0.98]">
                {tObj({
                  nl: 'Betreed Restaurant (Scheveningen)',
                  en: 'Enter Restaurant (Scheveningen)',
                  ar: 'دخول المطعم (شيفينينغن)'
                })}
              </div>
            </div>
          </div>

          {/* Card 2: Rotterdam */}
          <div
            onClick={() => handleBranchSelect('rotterdam')}
            className="group relative h-[320px] sm:h-[380px] rounded-3xl overflow-hidden border border-sand/20 hover:border-terracotta/50 shadow-2xl hover:shadow-terracotta/10 cursor-pointer transition-all duration-500 transform hover:-translate-y-1.5 flex flex-col justify-end"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/hero_yemeni_mandi.jpg"
                alt="Yemeni Restaurant Rotterdam Waterfront"
                fill
                priority
                className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-w-768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/75 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end h-full">
              <div className="inline-flex items-center gap-1.5 bg-terracotta/90 border border-sand/30 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase w-fit mb-3 shadow-md">
                <MapPin className="w-3.5 h-3.5" />
                <span>Rotterdam</span>
              </div>

              <h3 className="font-serif font-bold text-xl sm:text-2xl text-cream-light mb-4 group-hover:text-white transition-colors">
                Rotterdam Waterfront
              </h3>

              {/* Features snippet */}
              <ul className="space-y-2 mb-6 text-cream-light/75 text-xs sm:text-sm">
                {BRANCHES.rotterdam.features.slice(0, 2).map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-saffron flex-shrink-0" />
                    <span>{tObj(feat)}</span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <div className="w-full py-3 bg-cream/10 border border-cream/20 rounded-xl text-center font-semibold text-xs sm:text-sm tracking-wide text-cream group-hover:bg-terracotta group-hover:border-terracotta group-hover:text-white transition-all shadow-md group-hover:shadow-lg active:scale-[0.98]">
                {tObj({
                  nl: 'Betreed Restaurant (Rotterdam)',
                  en: 'Enter Restaurant (Rotterdam)',
                  ar: 'دخول المطعم (روتردام)'
                })}
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer info */}
      <footer className="relative z-10 w-full py-6 text-center text-xs sm:text-sm text-sand/50 border-t border-sand/10 bg-charcoal/40 backdrop-blur-sm mt-8">
        <p className="flex justify-center items-center gap-2">
          <span>{tObj({ nl: '100% Halal Keuken', en: '100% Halal Kitchen', ar: 'مطبخ حلال 100%' })}</span>
          <span>•</span>
          <span>{tObj({ nl: 'Authentieke Jemenitische Gastvrijheid', en: 'Authentic Yemeni Hospitality', ar: 'كرم ضيافة يمني أصيل' })}</span>
        </p>
      </footer>
    </div>
  );
};
