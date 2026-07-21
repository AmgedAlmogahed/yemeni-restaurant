'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MapPin, Calendar, Building2, X } from 'lucide-react';
import { BRANCHES } from '@/lib/data/restaurant-data';
import { useLanguage } from '@/lib/i18n/language-context';

export const MobileBottomBar: React.FC = () => {
  const pathname = usePathname();
  const { language, t, tObj } = useLanguage();
  const [selectedBranchKey, setSelectedBranchKey] = useState<'scheveningen' | 'rotterdam'>('scheveningen');
  const [showBranchModal, setShowBranchModal] = useState(false);

  // If user is on a branch-specific page, automatically adapt
  const currentBranch = pathname.includes('rotterdam')
    ? BRANCHES.rotterdam
    : BRANCHES.scheveningen;

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-burgundy/95 backdrop-blur-md text-cream border-t border-sand/30 shadow-2xl px-3 py-2">
        <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
          {/* Branch Switcher Pill */}
          <button
            onClick={() => setShowBranchModal(true)}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-charcoal/40 text-cream/90 hover:text-white text-[11px] font-medium leading-none transition-colors border border-sand/20 min-w-[72px]"
          >
            <Building2 className="w-4 h-4 text-saffron mb-1" />
            <span className="truncate max-w-[64px]">
              {pathname.includes('rotterdam') ? 'Rotterdam' : 'Scheveningen'}
            </span>
          </button>

          {/* Call Action */}
          <a
            href={`tel:${currentBranch.phone.replace(/\s+/g, '')}`}
            className="flex-1 flex items-center justify-center gap-1.5 bg-coffee/80 hover:bg-coffee text-cream py-2.5 px-3 rounded-xl text-xs font-semibold border border-sand/30 active:scale-95 transition-transform"
          >
            <Phone className="w-3.5 h-3.5 text-terracotta" />
            <span>{t('action.call')}</span>
          </a>

          {/* Directions Action */}
          <a
            href={currentBranch.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 bg-coffee/80 hover:bg-coffee text-cream py-2.5 px-3 rounded-xl text-xs font-semibold border border-sand/30 active:scale-95 transition-transform"
          >
            <MapPin className="w-3.5 h-3.5 text-saffron" />
            <span>{t('action.directions')}</span>
          </a>

          {/* Reserve Primary Action */}
          <Link
            href={`/reserve?branch=${currentBranch.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 bg-terracotta hover:bg-terracotta-hover text-white py-2.5 px-3 rounded-xl text-xs font-bold shadow-md active:scale-95 transition-transform"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t('action.reserve')}</span>
          </Link>
        </div>
      </div>

      {/* Branch Selection Modal on Mobile */}
      {showBranchModal && (
        <div className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-cream-light text-charcoal w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-sand/40 animate-slideUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-lg text-burgundy">
                {tObj({
                  nl: 'Kies een vestiging',
                  en: 'Choose a location',
                  ar: 'اختر الفرع'
                })}
              </h3>
              <button
                onClick={() => setShowBranchModal(false)}
                className="p-1 rounded-lg hover:bg-sand/20"
              >
                <X className="w-5 h-5 text-charcoal/60" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {(['scheveningen', 'rotterdam'] as const).map((branchKey) => {
                const b = BRANCHES[branchKey];
                const isSelected = selectedBranchKey === branchKey;
                return (
                  <button
                    key={branchKey}
                    onClick={() => {
                      setSelectedBranchKey(branchKey);
                      setShowBranchModal(false);
                    }}
                    className={`flex items-start gap-3 p-3.5 rounded-xl text-left transition-all border ${
                      isSelected
                        ? 'border-terracotta bg-terracotta/10 ring-1 ring-terracotta'
                        : 'border-sand/40 hover:bg-sand/10'
                    }`}
                  >
                    <MapPin className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isSelected ? 'text-terracotta' : 'text-coffee'}`} />
                    <div>
                      <p className="font-semibold text-sm text-burgundy">{b.name[language] || b.name.nl}</p>
                      <p className="text-xs text-charcoal/70">{b.address}, {b.city}</p>
                      <p className="text-[11px] text-terracotta font-medium mt-1">{b.phone}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
