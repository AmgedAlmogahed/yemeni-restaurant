'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { ChevronRight, Heart, Flame, Users, Sparkles } from 'lucide-react';

export const OurStoryPreview: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  return (
    <section className="py-20 bg-cream-light relative overflow-hidden border-y border-sand/30">
      <YemeniOrnament variant="watermark" size={320} className="absolute left-0 top-1/2 -translate-y-1/2 text-sand opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Visual Collage */}
          <div className="relative">
            <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-sand/40">
              <Image
                src="/images/scheveningen_interior.jpg"
                alt="Yemeni Restaurant Hospitality Experience"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
            </div>

            {/* Overlapping Detail Card */}
            <div className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:right-6 bg-burgundy text-cream p-5 sm:p-6 rounded-2xl shadow-xl border border-sand/30 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-full bg-terracotta text-white">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-sand">Mandi Subterranean Ovens</h4>
                  <p className="text-xs text-sand-light/80">4 Hours Slow Slow-Roasted</p>
                </div>
              </div>
              <p className="text-xs text-sand-light/90 italic leading-snug">
                &quot;Traditional wood-fired ovens locking in moisture &amp; aromatic Hawaij spices.&quot;
              </p>
            </div>
          </div>

          {/* Right: Narrative Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-terracotta text-xs sm:text-sm font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-saffron" />
              <span>
                {tObj({
                  nl: 'Onze Filosofie',
                  en: 'Our Culinary Heritage',
                  ar: 'تراثنا الطهي'
                })}
              </span>
            </div>

            <h2 className="font-serif font-bold text-3xl sm:text-5xl text-burgundy leading-tight">
              {tObj({
                nl: 'Uit Jemen, geserveerd met hart en ziel',
                en: 'From Yemen, served with heart',
                ar: 'من اليمن.. يقدم بكل الحب والضيافة'
              })}
            </h2>

            <p className="text-charcoal/80 text-base sm:text-lg leading-relaxed">
              {tObj({
                nl: 'Jemenitisch eten is gemaakt om te delen. Onze keuken brengt langzame garing, geurige specerijen en de royale warmte van Jemenitische gastvrijheid naar gasten in Scheveningen en Rotterdam.',
                en: 'Yemeni food is made for sharing. Our restaurant brings together slow cooking, fragrant spices and generous hospitality, introducing the ancient traditions of Yemen to guests across the Netherlands.',
                ar: 'الطعام اليمني صُمم للمشاركة. يجمع مطعمنا بين تقاليد الطهي البطيء والبهارات العطرية وكرم الضيافة اليمني الأصيل في شيفينينغن وروتردام.'
              })}
            </p>

            {/* Key Pillars Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-cream border border-sand/40">
                <div className="flex items-center gap-2 font-serif font-bold text-burgundy text-base mb-1">
                  <Users className="w-4 h-4 text-terracotta" />
                  <span>Samen Genieten</span>
                </div>
                <p className="text-xs text-charcoal/70">
                  Rijke schotels opgemaakt om gezellig met familie en vrienden te delen.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cream border border-sand/40">
                <div className="flex items-center gap-2 font-serif font-bold text-burgundy text-base mb-1">
                  <Heart className="w-4 h-4 text-terracotta" />
                  <span>Authentieke Hawaij</span>
                </div>
                <p className="text-xs text-charcoal/70">
                  Echte Jemenitische kruidenmengsels geïmporteerd voor de puurste smaak.
                </p>
              </div>
            </div>

            {/* Discover Link */}
            <div className="pt-4">
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 text-terracotta font-serif font-bold text-lg hover:text-burgundy transition-colors group"
              >
                <span>{tObj({ nl: 'Ontdek Ons Volledige Verhaal', en: 'Discover Our Story', ar: 'اكتشف قصتنا الكاملة' })}</span>
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
