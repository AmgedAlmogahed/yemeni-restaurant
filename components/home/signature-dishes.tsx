'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { MENU_ITEMS, MenuItem } from '@/lib/data/restaurant-data';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { Flame, Sparkles, CheckCircle2, ChevronRight, Eye } from 'lucide-react';

export const SignatureDishes: React.FC = () => {
  const { language, t, tObj } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState<'scheveningen' | 'rotterdam'>('scheveningen');
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);

  const signatureItems = MENU_ITEMS.filter((item) => item.isSignature || item.isPopular).slice(0, 6);

  return (
    <section className="py-20 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-terracotta text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4 text-saffron" />
            <span>
              {tObj({
                nl: 'Ambachtelijke Huis-specialiteiten',
                en: 'Signature Yemeni Specialties',
                ar: 'أطباقنا اليمنية المميزة'
              })}
            </span>
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-5xl text-burgundy tracking-tight">
            {tObj({
              nl: 'Bereid met liefde en traditionele specerijen',
              en: 'Prepared with tradition, heart and Hawaij spices',
              ar: 'تُعد بحب وعلى أصول البهارات اليمنية'
            })}
          </h2>
          <p className="text-charcoal/70 text-base sm:text-lg mt-3">
            {tObj({
              nl: 'Van urenlang langzaam gegaard lamsvlees in subterranean mandi ovens tot zinderend hete stenen potten.',
              en: 'From hours of slow subterranean mandi roasting to sizzling hot stone pot stews.',
              ar: 'من اللحم المطهو في المندي التحت أرضي إلى الفخارات الحجرية الساخنة.'
            })}
          </p>

          {/* Branch Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-sand/30 border border-sand/50 mt-6">
            <button
              onClick={() => setSelectedBranch('scheveningen')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                selectedBranch === 'scheveningen' ? 'bg-burgundy text-white shadow' : 'text-charcoal/80'
              }`}
            >
              Scheveningen Prijzen
            </button>
            <button
              onClick={() => setSelectedBranch('rotterdam')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                selectedBranch === 'rotterdam' ? 'bg-burgundy text-white shadow' : 'text-charcoal/80'
              }`}
            >
              Rotterdam Prijzen
            </button>
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatureItems.map((dish) => {
            const price = dish.prices[selectedBranch];
            return (
              <div
                key={dish.id}
                className="bg-cream-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-sand/40 flex flex-col group"
              >
                {/* Dish Photo */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-sand/20">
                  <Image
                    src={dish.image}
                    alt={dish.name[language] || dish.name.nl}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-60" />

                  {/* Badge */}
                  {dish.isSignature && (
                    <span className="absolute top-3 left-3 bg-terracotta text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      <span>Signature Dish</span>
                    </span>
                  )}

                  {/* Price Tag */}
                  <div className="absolute bottom-3 right-3 bg-burgundy/90 backdrop-blur-md text-white font-serif font-bold text-lg px-3 py-1 rounded-xl shadow-lg border border-sand/30">
                    €{price.toFixed(2)}
                  </div>
                </div>

                {/* Dish Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-serif font-bold text-xl text-burgundy group-hover:text-terracotta transition-colors">
                        {dish.name[language] || dish.name.nl}
                      </h3>
                      {dish.arabicName && (
                        <span className="font-arabic text-sm font-semibold text-terracotta" dir="rtl">
                          {dish.arabicName}
                        </span>
                      )}
                    </div>

                    <p className="text-charcoal/80 text-sm leading-relaxed mb-4 line-clamp-3">
                      {dish.description[language] || dish.description.nl}
                    </p>
                  </div>

                  <div>
                    {/* Dietary Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      {dish.dietaryTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sand/30 text-coffee border border-sand/40"
                        >
                          {tag === 'halal' && '✓ 100% Halal'}
                          {tag === 'vegetarian' && '🌱 Vegetarisch'}
                          {tag === 'vegan' && '🌿 Vegan'}
                          {tag === 'spicy' && '🌶️ Pittig'}
                          {tag === 'gluten_free' && 'Glutenvrij'}
                        </span>
                      ))}
                    </div>

                    {/* Action */}
                    <button
                      onClick={() => setActiveModalItem(dish)}
                      className="w-full flex items-center justify-center gap-2 bg-sand/20 hover:bg-terracotta hover:text-white text-burgundy font-semibold text-xs py-2.5 rounded-xl transition-all border border-sand/40"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{tObj({ nl: 'Bekijk details & allergene', en: 'View details & allergens', ar: 'عرض التفاصيل والحساسية' })}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-burgundy hover:bg-coffee text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span>{t('action.explore_menu')}</span>
            <ChevronRight className="w-4 h-4 text-saffron" />
          </Link>
        </div>

      </div>

      {/* Dish Detail Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream-light text-charcoal w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-sand/50 animate-scaleUp">
            <div className="relative h-56 w-full">
              <Image
                src={activeModalItem.image}
                alt={activeModalItem.name[language] || activeModalItem.name.nl}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-3 right-3 bg-charcoal/70 text-white rounded-full p-2 hover:bg-charcoal"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif font-bold text-2xl text-burgundy">
                  {activeModalItem.name[language] || activeModalItem.name.nl}
                </h3>
                <span className="font-serif font-bold text-xl text-terracotta">
                  €{activeModalItem.prices[selectedBranch].toFixed(2)}
                </span>
              </div>
              {activeModalItem.arabicName && (
                <p className="font-arabic text-terracotta font-semibold mb-3 text-right" dir="rtl">
                  {activeModalItem.arabicName}
                </p>
              )}
              <p className="text-charcoal/80 text-sm leading-relaxed mb-4">
                {activeModalItem.description[language] || activeModalItem.description.nl}
              </p>
              
              <div className="bg-cream p-3 rounded-xl border border-sand/40 mb-4 text-xs space-y-1">
                <p className="font-semibold text-burgundy">
                  {tObj({ nl: 'Allergenen & Dieet informatie:', en: 'Allergen & Dietary info:', ar: 'معلومات الحساسية:' })}
                </p>
                <p className="text-charcoal/70">
                  {activeModalItem.allergens?.join(', ') || 'Geen bekende allergenen gemeld.'}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="px-4 py-2 bg-sand/30 hover:bg-sand/50 text-charcoal rounded-xl text-sm font-semibold"
                >
                  Sluiten
                </button>
                <Link
                  href={`/reserve?branch=${selectedBranch}`}
                  className="px-5 py-2 bg-terracotta hover:bg-terracotta-hover text-white rounded-xl text-sm font-semibold shadow"
                >
                  {t('action.reserve')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
