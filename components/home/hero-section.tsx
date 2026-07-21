'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES } from '@/lib/data/restaurant-data';
import { Calendar, UtensilsCrossed, MapPin, ChevronRight, Award, ShieldCheck } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

interface HeroSectionProps {
  initialBranch?: 'scheveningen' | 'rotterdam';
  onBranchChange?: (branch: 'scheveningen' | 'rotterdam') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ initialBranch = 'scheveningen', onBranchChange }) => {
  const { language, t, tObj } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState<'scheveningen' | 'rotterdam'>(initialBranch);

  useEffect(() => {
    if (initialBranch) {
      setSelectedBranch(initialBranch);
    }
  }, [initialBranch]);

  const handleBranchSelect = (branch: 'scheveningen' | 'rotterdam') => {
    setSelectedBranch(branch);
    if (onBranchChange) {
      onBranchChange(branch);
    }
  };

  const branch = BRANCHES[selectedBranch];

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Hero Background Image with Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_yemeni_mandi.jpg"
          alt="Authentic Yemeni Mandi Platter"
          fill
          priority
          className="object-cover object-center scale-105 transition-transform duration-10000 ease-out"
          sizes="100vw"
        />
        {/* Dark Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/40" />
        <div className="absolute inset-0 bg-radial-vignette opacity-40" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16 lg:py-24">
        
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal/60 backdrop-blur-md border border-sand/40 text-sand text-xs sm:text-sm font-medium mb-6 shadow-lg">
          <ShieldCheck className="w-4 h-4 text-saffron" />
          <span>
            {tObj({
              nl: 'Authentieke Jemenitische gastvrijheid in Nederland',
              en: 'Authentic Yemeni hospitality in the Netherlands',
              ar: 'كرم الضيافة اليمني الأصيل في هولندا'
            })}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-cream mb-6 leading-[1.1] drop-shadow-md">
          {tObj({
            nl: 'Een royale smaak van Jemen',
            en: 'A generous taste of Yemen',
            ar: 'طعم يمني أصيل وكرم بلا حدود'
          })}
        </h1>

        {/* Supporting Copy */}
        <p className="text-base sm:text-xl lg:text-2xl text-cream-light/90 max-w-3xl mx-auto font-normal leading-relaxed mb-8 drop-shadow">
          {tObj({
            nl: 'Traag gegaarde mandi, aromatische basmati rijst, traditionele stoofpotten en de warmte van Jemenitische gastvrijheid — geserveerd in Scheveningen en Rotterdam.',
            en: 'Slow-cooked mandi, fragrant rice, traditional stews and the warmth of Yemeni hospitality—served in Scheveningen and Rotterdam.',
            ar: 'أطباق المندي المطهوة بطيئاً، الأرز المعطر بالبهارات، الفخار الساخن وكرم الضيافة — في شيفينينغن وروتردام.'
          })}
        </p>

        {/* Branch Selector Pill */}
        <div className="inline-flex items-center p-1.5 rounded-2xl bg-charcoal/80 backdrop-blur-md border border-sand/30 mb-8 max-w-md mx-auto shadow-xl">
          <span className="text-xs text-sand px-3 font-semibold hidden sm:inline">
            {tObj({ nl: 'Kies vestiging:', en: 'Select Location:', ar: 'اختر الفرع:' })}
          </span>
          <button
            onClick={() => handleBranchSelect('scheveningen')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedBranch === 'scheveningen'
                ? 'bg-terracotta text-white shadow-md'
                : 'text-sand-light hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-saffron" />
            <span>Scheveningen</span>
          </button>
          <button
            onClick={() => handleBranchSelect('rotterdam')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedBranch === 'rotterdam'
                ? 'bg-terracotta text-white shadow-md'
                : 'text-sand-light hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-saffron" />
            <span>Rotterdam</span>
          </button>
        </div>

        {/* Primary & Secondary Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <Link
            href={`/reserve?branch=${branch.id}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-8 py-4 rounded-xl font-semibold text-base shadow-xl hover:shadow-2xl transition-all active:scale-95 group"
          >
            <Calendar className="w-5 h-5" />
            <span>{t('action.reserve')} ({branch.city})</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/menu"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cream/15 hover:bg-cream/25 text-cream border border-cream/30 px-8 py-4 rounded-xl font-semibold text-base backdrop-blur-md transition-all active:scale-95"
          >
            <UtensilsCrossed className="w-5 h-5 text-saffron" />
            <span>{t('action.explore_menu')}</span>
          </Link>
        </div>

        {/* Subtle Decorative Ornament */}
        <YemeniOrnament variant="divider" size={28} className="mt-12 text-sand/60" />

      </div>
    </section>
  );
};
