'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { MENU_CATEGORIES, MENU_ITEMS, MenuItem, BRANCHES } from '@/lib/data/restaurant-data';
import { Search, Download, Filter, Flame, Info, Check, Eye, ChevronRight, Calendar } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

export const MenuClient: React.FC = () => {
  const { language, t, tObj } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState<'scheveningen' | 'rotterdam'>('scheveningen');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }

      // Dietary match
      if (dietaryFilter !== 'all') {
        if (dietaryFilter === 'vegetarian' && !item.dietaryTags.includes('vegetarian')) return false;
        if (dietaryFilter === 'halal' && !item.dietaryTags.includes('halal')) return false;
        if (dietaryFilter === 'spicy' && !item.dietaryTags.includes('spicy')) return false;
        if (dietaryFilter === 'gluten_free' && !item.dietaryTags.includes('gluten_free')) return false;
      }

      // Search match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const nameNl = item.name.nl.toLowerCase();
        const nameEn = item.name.en.toLowerCase();
        const nameAr = (item.arabicName || '').toLowerCase();
        const desc = (item.description[language] || item.description.nl).toLowerCase();
        return nameNl.includes(query) || nameEn.includes(query) || nameAr.includes(query) || desc.includes(query);
      }

      return true;
    });
  }, [activeCategory, dietaryFilter, searchQuery, language]);

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      
      {/* Menu Header */}
      <div className="bg-burgundy text-cream py-12 md:py-16 px-4 relative overflow-hidden mb-8">
        <YemeniOrnament variant="watermark" size={300} className="absolute right-0 top-0 text-sand opacity-10" />
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <YemeniOrnament variant="divider" size={24} className="text-saffron mx-auto my-0" />
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-sand tracking-tight">
            {tObj({
              nl: 'Authentieke Jemenitische Menukaart',
              en: 'Authentic Yemeni Menu',
              ar: 'قائمة الطعام اليمنية الأصيلة'
            })}
          </h1>
          <p className="text-sand-light/80 text-sm sm:text-base max-w-2xl mx-auto">
            {tObj({
              nl: 'Langzaam gegaard vlees, aromatische specerijen en traditionele bijgerechten. Selecteer uw vestiging voor de actuele prijzen.',
              en: 'Slow-cooked meats, fragrant spices, and traditional side dishes. Choose your branch for accurate pricing.',
              ar: 'أطباق طازجة ومطهوة بطيئاً على أصول البهارات اليمنية. اختر الفرع لعرض الأسعار الدقيقة.'
            })}
          </p>

          {/* Branch Switcher Selector */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-sand font-semibold uppercase tracking-wider">
              {tObj({ nl: 'Gekozen Vestiging:', en: 'Selected Branch:', ar: 'الفرع المحدد:' })}
            </span>
            <div className="inline-flex p-1 rounded-xl bg-charcoal/60 border border-sand/40 backdrop-blur-md">
              <button
                onClick={() => setSelectedBranch('scheveningen')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  selectedBranch === 'scheveningen'
                    ? 'bg-terracotta text-white shadow-md'
                    : 'text-sand-light hover:text-white'
                }`}
              >
                Scheveningen / Den Haag
              </button>
              <button
                onClick={() => setSelectedBranch('rotterdam')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  selectedBranch === 'rotterdam'
                    ? 'bg-terracotta text-white shadow-md'
                    : 'text-sand-light hover:text-white'
                }`}
              >
                Rotterdam Waterfront
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls Bar: Search, Dietary Filters, PDF Download */}
        <div className="bg-cream-light p-4 sm:p-6 rounded-2xl border border-sand/40 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tObj({
                  nl: 'Zoek gerechten (bijv. Mandi, Fahsa)...',
                  en: 'Search dishes (e.g. Mandi, Fahsa)...',
                  ar: 'ابحث عن أطباق (مثل مندي، فحسة)...'
                })}
                className="w-full bg-cream pl-10 pr-4 py-2.5 rounded-xl border border-sand/50 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta text-charcoal"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-charcoal/50 hover:text-charcoal"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Dietary Tags Filter */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
              <span className="text-xs font-semibold text-burgundy flex items-center gap-1 flex-shrink-0">
                <Filter className="w-3.5 h-3.5 text-terracotta" />
                <span>Filter:</span>
              </span>
              {[
                { id: 'all', label: 'Alles' },
                { id: 'halal', label: '✓ 100% Halal' },
                { id: 'vegetarian', label: '🌱 Vegetarisch' },
                { id: 'spicy', label: '🌶️ Pittig' },
                { id: 'gluten_free', label: 'Glutenvrij' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setDietaryFilter(filter.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium flex-shrink-0 transition-colors border ${
                    dietaryFilter === filter.id
                      ? 'bg-burgundy text-white border-burgundy'
                      : 'bg-cream text-charcoal/80 border-sand/40 hover:bg-sand/20'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Optional PDF Download Button */}
            <a
              href="#pdf-download"
              onClick={(e) => {
                e.preventDefault();
                alert(tObj({
                  nl: 'Digitale menukaart is direct interactief beschikbaar op deze pagina. Een PDF printversie kan gedownload worden via de receptie van het restaurant.',
                  en: 'Digital interactive menu is live on this page. Printable PDF available upon request.',
                  ar: 'القائمة الرقمية التفاعلية متاحة مباشرة على هذه الصفحة.'
                }));
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sand/20 hover:bg-sand/40 text-burgundy text-xs font-semibold border border-sand/40 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-terracotta" />
              <span>PDF Menukaart</span>
            </a>

          </div>

          {/* Sticky Category Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-sand/30 no-scrollbar">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex-shrink-0 transition-all ${
                activeCategory === 'all'
                  ? 'bg-terracotta text-white shadow'
                  : 'bg-cream text-charcoal/80 hover:bg-sand/30'
              }`}
            >
              Alle Categorieën ({MENU_ITEMS.length})
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const count = MENU_ITEMS.filter((i) => i.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex-shrink-0 transition-all ${
                    activeCategory === cat.id
                      ? 'bg-terracotta text-white shadow'
                      : 'bg-cream text-charcoal/80 hover:bg-sand/30'
                  }`}
                >
                  {cat.name[language] || cat.name.nl} ({count})
                </button>
              );
            })}
          </div>

        </div>

        {/* Menu Items List / Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-cream-light rounded-2xl border border-sand/40 space-y-3">
            <Info className="w-8 h-8 text-terracotta mx-auto" />
            <h3 className="font-serif font-bold text-xl text-burgundy">Geen gerechten gevonden</h3>
            <p className="text-charcoal/70 text-sm max-w-md mx-auto">
              Probeer de zoekopdracht aan te passen of kies een andere categorie.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setDietaryFilter('all');
              }}
              className="px-4 py-2 bg-terracotta text-white rounded-xl text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((dish) => {
              const price = dish.prices[selectedBranch];
              return (
                <div
                  key={dish.id}
                  className="bg-cream-light rounded-2xl p-5 border border-sand/40 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 group"
                >
                  {/* Dish Photo */}
                  <div className="relative h-44 sm:h-auto sm:w-40 flex-shrink-0 rounded-xl overflow-hidden bg-sand/20">
                    <Image
                      src={dish.image}
                      alt={dish.name[language] || dish.name.nl}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                    {dish.isSignature && (
                      <span className="absolute top-2 left-2 bg-terracotta text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                        Signature
                      </span>
                    )}
                  </div>

                  {/* Dish Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <h3 className="font-serif font-bold text-lg text-burgundy group-hover:text-terracotta transition-colors">
                            {dish.name[language] || dish.name.nl}
                          </h3>
                          {dish.arabicName && (
                            <p className="font-arabic text-xs font-semibold text-terracotta" dir="rtl">
                              {dish.arabicName}
                            </p>
                          )}
                        </div>
                        <span className="font-serif font-bold text-lg text-burgundy bg-sand/30 px-2.5 py-0.5 rounded-lg border border-sand/40">
                          €{price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-charcoal/80 text-xs leading-relaxed mb-3 line-clamp-3">
                        {dish.description[language] || dish.description.nl}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {dish.dietaryTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-sand/20 text-coffee border border-sand/30"
                          >
                            {tag === 'halal' && '✓ Halal'}
                            {tag === 'vegetarian' && '🌱 Veggie'}
                            {tag === 'spicy' && '🌶️ Pittig'}
                            {tag === 'gluten_free' && 'Glutenvrij'}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setModalItem(dish)}
                        className="inline-flex items-center gap-1 text-xs text-terracotta font-semibold hover:underline"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Bekijk ingredienten & allergenen</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Allergy Disclaimer */}
        <div className="mt-12 bg-cream-light p-6 rounded-2xl border border-sand/40 text-xs text-charcoal/70 flex items-start gap-3">
          <Info className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-burgundy mb-1">Allergieën & Dieetwensen Notice</p>
            <p>
              Heeft u een allergie of speciale dieetwens? Meld dit a.u.b. vooraf aan ons personeel bij het reserveren of bestellen.
              Alle gerechten worden met uiterste zorg bereid in een keuken waar noten, gluteningrediënten en zuivel verwerkt worden.
            </p>
          </div>
        </div>

      </div>

      {/* Modal Detail Window */}
      {modalItem && (
        <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream-light text-charcoal w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-sand/50 animate-scaleUp">
            <div className="relative h-56 w-full">
              <Image
                src={modalItem.image}
                alt={modalItem.name[language] || modalItem.name.nl}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setModalItem(null)}
                className="absolute top-3 right-3 bg-charcoal/70 text-white rounded-full p-2 hover:bg-charcoal"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-serif font-bold text-2xl text-burgundy">
                  {modalItem.name[language] || modalItem.name.nl}
                </h3>
                <span className="font-serif font-bold text-xl text-terracotta">
                  €{modalItem.prices[selectedBranch].toFixed(2)}
                </span>
              </div>
              {modalItem.arabicName && (
                <p className="font-arabic text-terracotta font-semibold mb-3 text-right" dir="rtl">
                  {modalItem.arabicName}
                </p>
              )}
              <p className="text-charcoal/80 text-sm leading-relaxed mb-4">
                {modalItem.description[language] || modalItem.description.nl}
              </p>

              <div className="bg-cream p-3 rounded-xl border border-sand/40 mb-4 text-xs space-y-1">
                <p className="font-semibold text-burgundy">Allergenen & Dieet Status:</p>
                <p className="text-charcoal/70">
                  {modalItem.allergens?.join(', ') || 'Geen bekende allergeen-waarschuwingen voor dit gerecht.'}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setModalItem(null)}
                  className="px-4 py-2 bg-sand/30 text-charcoal rounded-xl text-sm font-semibold"
                >
                  Sluiten
                </button>
                <Link
                  href={`/reserve?branch=${selectedBranch}`}
                  className="px-5 py-2 bg-terracotta text-white rounded-xl text-sm font-semibold shadow"
                >
                  Tafel Reserveren
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
