'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

export const ClosingCta: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  return (
    <section className="relative py-24 bg-charcoal text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_yemeni_mandi.jpg"
          alt="Yemeni Restaurant Dining Table"
          fill
          className="object-cover object-center opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <YemeniOrnament variant="divider" size={32} className="text-saffron mx-auto" />

        <h2 className="font-serif font-bold text-4xl sm:text-6xl text-cream tracking-tight">
          {tObj({
            nl: 'Uw tafel staat voor u klaar',
            en: 'Your table is waiting',
            ar: 'طاولتكم بانتظاركم'
          })}
        </h2>

        <p className="text-lg sm:text-2xl text-sand-light/90 max-w-2xl mx-auto font-normal leading-relaxed">
          {tObj({
            nl: 'Kies uw dichtstbijzijnde vestiging en ervaar de warme, royale gastvrijheid van Jemen.',
            en: 'Choose your nearest location and experience the warmth of Yemeni hospitality.',
            ar: 'اختر الفرع الأقرب إليك واستمتع بكرم الضيافة اليمني الأصيل.'
          })}
        </p>

        {/* Dual Location Reserve Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto pt-4">
          <Link
            href="/reserve?branch=scheveningen"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-8 py-4 rounded-xl font-bold text-base shadow-xl active:scale-95 transition-all group"
          >
            <Calendar className="w-5 h-5" />
            <span>{tObj({ nl: 'Reserveren in Scheveningen', en: 'Reserve in Scheveningen', ar: 'حجز في شيفينينغن' })}</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/reserve?branch=rotterdam"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-burgundy hover:bg-coffee text-white border border-sand/40 px-8 py-4 rounded-xl font-bold text-base shadow-xl active:scale-95 transition-all group"
          >
            <Calendar className="w-5 h-5 text-saffron" />
            <span>{tObj({ nl: 'Reserveren in Rotterdam', en: 'Reserve in Rotterdam', ar: 'حجز في روتردام' })}</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
};
