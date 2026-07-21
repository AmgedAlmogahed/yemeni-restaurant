'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES, Branch } from '@/lib/data/restaurant-data';
import { MapPin, Phone, Clock, Calendar, Navigation, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const LocationsPreview: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  const branchList = [BRANCHES.scheveningen, BRANCHES.rotterdam];

  return (
    <section className="py-20 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-terracotta text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4 text-saffron" />
            <span>
              {tObj({
                nl: 'Onze Twee Sfeervolle Vestigingen',
                en: 'Our Two Atmosphere Locations',
                ar: 'فرعانا في هولندا'
              })}
            </span>
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-5xl text-burgundy tracking-tight">
            {tObj({
              nl: 'Kom langs in Scheveningen of Rotterdam',
              en: 'Visit Us in Scheveningen or Rotterdam',
              ar: 'زورونا في شيفينينغن أو روتردام'
            })}
          </h2>
          <p className="text-charcoal/70 text-base sm:text-lg mt-3">
            {tObj({
              nl: 'Beide vestigingen bieden royale zitplaatsen, een warme sfeer en 100% Halal gerechten.',
              en: 'Both branches feature generous seating, warm hospitality and 100% Halal certified dining.',
              ar: 'يقدم كلا الفرعين جلسات مريحة وأجواء دافئة وأطباق حلال 100%.'
            })}
          </p>
        </div>

        {/* Location Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {branchList.map((b: Branch) => (
            <div
              key={b.id}
              className="bg-cream-light rounded-2xl overflow-hidden shadow-lg border border-sand/40 hover:shadow-2xl transition-all duration-300 flex flex-col group"
            >
              {/* Branch Image Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-sand/20">
                <Image
                  src={b.image}
                  alt={b.name[language] || b.name.nl}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 left-4 bg-emerald-700/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  <span>{t('status.open_now')} (13:00 - 22:00/23:00)</span>
                </div>

                {/* City Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cream drop-shadow-md">
                    {b.name[language] || b.name.nl}
                  </h3>
                  <p className="text-sand-light text-xs sm:text-sm font-medium flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-saffron" />
                    <span>{b.address}, {b.postalCode} {b.cityRegion}</span>
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                
                {/* Highlights & Hours */}
                <div className="space-y-4">
                  <div className="bg-cream p-4 rounded-xl border border-sand/30 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-burgundy">
                      <Clock className="w-4 h-4 text-terracotta" />
                      <span>Openingstijden:</span>
                      <span className="text-charcoal/80 font-normal">
                        {b.openingHours.summary[language] || b.openingHours.summary.nl}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-burgundy">
                      <Phone className="w-4 h-4 text-terracotta" />
                      <span>Telefoon:</span>
                      <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="text-terracotta font-bold hover:underline">
                        {b.phone}
                      </a>
                    </div>
                  </div>

                  {/* Feature Tags */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal/80">
                    {b.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0" />
                        <span>{feat[language] || feat.nl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href={`/reserve?branch=${b.id}`}
                      className="flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white py-3 rounded-xl font-semibold text-xs sm:text-sm shadow active:scale-95 transition-transform"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{t('action.reserve')}</span>
                    </Link>

                    <a
                      href={b.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-coffee/90 hover:bg-coffee text-white py-3 rounded-xl font-semibold text-xs sm:text-sm active:scale-95 transition-transform"
                    >
                      <Navigation className="w-4 h-4 text-saffron" />
                      <span>{t('action.directions')}</span>
                    </a>
                  </div>

                  <Link
                    href={`/locations/${b.slug}`}
                    className="w-full flex items-center justify-center gap-1.5 text-burgundy hover:text-terracotta text-xs font-bold py-2 transition-colors group/link"
                  >
                    <span>{t('action.view_branch')} ({b.city})</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
