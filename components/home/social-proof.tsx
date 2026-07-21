'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n/language-context';
import { Star, MessageSquare, ShieldCheck, MapPin } from 'lucide-react';
import { BRANCHES } from '@/lib/data/restaurant-data';

export const SocialProof: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  return (
    <section className="py-16 bg-cream-light border-y border-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-cream p-8 rounded-2xl border border-sand/40 shadow-sm">
          
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-saffron" />
              <span>Geverifieerde Google Reviews Integatie</span>
            </div>
            <h3 className="font-serif font-bold text-2xl text-burgundy">
              {tObj({
                nl: 'Wat onze gasten vertellen',
                en: 'What our guests say',
                ar: 'آراء زوارنا الكرام'
              })}
            </h3>
            <p className="text-charcoal/70 text-sm max-w-xl">
              {tObj({
                nl: 'Wij verzamelen direct geverifieerde reviews via Google Maps voor zowel Scheveningen als Rotterdam.',
                en: 'Direct live Google Maps reviews integration for Scheveningen and Rotterdam branches.',
                ar: 'تقييمات مراجعي خرائط جوجل الحية لفرعي شيفينينغن وروتردام.'
              })}
            </p>
          </div>

          {/* Real Google Maps Links for Both Branches */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href={BRANCHES.scheveningen.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-burgundy hover:bg-coffee text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors shadow"
            >
              <MapPin className="w-4 h-4 text-saffron" />
              <span>Google Reviews (Scheveningen)</span>
            </a>
            <a
              href={BRANCHES.rotterdam.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-burgundy hover:bg-coffee text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors shadow"
            >
              <MapPin className="w-4 h-4 text-saffron" />
              <span>Google Reviews (Rotterdam)</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
