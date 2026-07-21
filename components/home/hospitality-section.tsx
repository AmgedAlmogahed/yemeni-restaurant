'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n/language-context';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { Sparkles } from 'lucide-react';

export const HospitalitySection: React.FC = () => {
  const { language, t, tObj } = useLanguage();

  const pillars = [
    {
      title: { nl: 'Gemaakt om te delen', en: 'Made for Sharing', ar: 'مخصصة للمشاركة' },
      desc: {
        nl: 'Grote royale schotels waar vrienden en familie rondom verzamelen om samen uit één schaal te eten.',
        en: 'Generous communal platters designed for family and friends to gather around and eat together.',
        ar: 'أطباق عائلية واسعة تجمع الأهل والأصدقاء على المائدة.'
      },
      image: '/images/hero_yemeni_mandi.jpg'
    },
    {
      title: { nl: 'Traag Gegaard in Tandoor', en: 'Subterranean Slow Cooking', ar: 'الطهي البطيء في التنور' },
      desc: {
        nl: 'Vlees dat 4 uur onder de grond wordt gegaard boven houtskool voor ongeëvenaarde malse droogheid.',
        en: 'Meat slow-roasted for 4 hours underground over charcoal embers for tender succulent perfection.',
        ar: 'طهي اللحم لمدة ٤ ساعات تحت الأرض على الفحم للحصول على أطري نسيج لحم.'
      },
      image: '/images/yemeni_fahsa_stone_pot.jpg'
    },
    {
      title: { nl: 'Authentieke Hawaij Specerijen', en: 'Aromatic Hawaij Spices', ar: 'بهارات الحوائج اليمنية' },
      desc: {
        nl: 'Geheime combinaties van kardemom, komijn, kruidnagel en saffraan geïmporteerd uit Jemen.',
        en: 'Secret spice blends of cardamom, cumin, cloves and saffron imported directly from Yemen.',
        ar: 'خلطات بهارات عريقة من الهيل والكمون والقرنفل والزعفران الأصلي.'
      },
      image: '/images/yemeni_tea_and_areeka.jpg'
    }
  ];

  return (
    <section className="py-20 bg-burgundy text-cream relative overflow-hidden">
      <YemeniOrnament variant="watermark" size={400} className="absolute right-0 top-0 text-sand opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-saffron text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4 text-terracotta" />
            <span>
              {tObj({
                nl: 'Jemenitische Eet-Traditie',
                en: 'Distinctive Yemeni Dining Culture',
                ar: 'تقاليد السفرة اليمنية'
              })}
            </span>
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-5xl text-sand tracking-tight">
            {tObj({
              nl: 'De kunst van royale gastvrijheid',
              en: 'The art of generous hospitality',
              ar: 'فن الضيافة والكرم الأصيل'
            })}
          </h2>
          <p className="text-sand-light/80 text-base sm:text-lg mt-3">
            {tObj({
              nl: 'Elke maaltijd is een viering van samenzijn, rijke smaken en eeuwenoude bereidingswijzen.',
              en: 'Every meal is a celebration of togetherness, deep rich flavors, and centuries-old culinary heritage.',
              ar: 'كل وجبة هي احتفال بالجمع الطيب والنكهات الغنية والتراث العريق.'
            })}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-charcoal/60 rounded-2xl overflow-hidden border border-sand/30 shadow-xl flex flex-col hover:border-terracotta transition-colors group"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title[language] || item.title.nl}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-xl text-sand mb-2 group-hover:text-terracotta transition-colors">
                    {item.title[language] || item.title.nl}
                  </h3>
                  <p className="text-sand-light/80 text-sm leading-relaxed">
                    {item.desc[language] || item.desc.nl}
                  </p>
                </div>
                <div className="pt-4">
                  <YemeniOrnament variant="divider" size={20} className="my-0 text-terracotta/80" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
