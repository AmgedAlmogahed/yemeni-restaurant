'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { LanguageProvider, useLanguage } from '@/lib/i18n/language-context';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { Flame, ShieldCheck, Heart, Users, Sparkles, ChevronRight, Calendar } from 'lucide-react';

function OurStoryContent() {
  const { language, tObj } = useLanguage();

  return (
    <div className="pt-24 pb-20 bg-cream">
      
      {/* Header Banner */}
      <div className="bg-burgundy text-cream py-16 px-4 relative overflow-hidden mb-16">
        <YemeniOrnament variant="watermark" size={350} className="absolute right-0 top-0 text-sand opacity-10" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <YemeniOrnament variant="divider" size={28} className="text-saffron mx-auto my-0" />
          <h1 className="font-serif font-bold text-4xl sm:text-6xl text-sand tracking-tight">
            {tObj({
              nl: 'Ons Verhaal & Eet-Traditie',
              en: 'Our Story & Culinary Heritage',
              ar: 'قصتنا وتراثنا الطهي'
            })}
          </h1>
          <p className="text-sand-light/80 text-base sm:text-lg max-w-2xl mx-auto font-serif italic">
            &quot;De eeuwenoude kunst van langzame garing, royale gastvrijheid en samen delen.&quot;
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Story Section 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-charcoal/80 text-base leading-relaxed">
            <span className="text-terracotta text-xs font-bold uppercase tracking-widest block">
              Eeuwenoude Oorsprong
            </span>
            <h2 className="font-serif font-bold text-3xl text-burgundy">
              Koken uit het hart van de Arabische wereld
            </h2>
            <p>
              Jemen staat bekend om een van de oudste culinaire tradities ter wereld. Gelegen aan de historische specerijenroutes ontwikkelde de Jemenitische keuken een volstrekt uniek karakter gebaseerd op verse ingrediënten, authentieke Hawaij specerijen en langzame garing op klei en houtskool.
            </p>
            <p>
              In onze keukens in Scheveningen en Rotterdam eren wij deze rijke tradities. Elk gerecht wordt met zorg en geduld bereid volgens authentieke familie-recepten.
            </p>
          </div>

          <div className="relative h-80 rounded-2xl overflow-hidden border border-sand/40 shadow-xl">
            <Image
              src="/images/hero_yemeni_mandi.jpg"
              alt="Yemeni Traditional Culinary Heritage"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <YemeniOrnament variant="divider" size={32} className="text-terracotta" />

        {/* Story Section 2: Subterranean Mandi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 rounded-2xl overflow-hidden border border-sand/40 shadow-xl order-2 md:order-1">
            <Image
              src="/images/yemeni_fahsa_stone_pot.jpg"
              alt="Madaara Stone Pot and Subterranean Cooking"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4 text-charcoal/80 text-base leading-relaxed order-1 md:order-2">
            <span className="text-terracotta text-xs font-bold uppercase tracking-widest block">
              Ambachtelijke Technieken
            </span>
            <h2 className="font-serif font-bold text-3xl text-burgundy">
              Het geheim van de subterranean oven (Tandoor)
            </h2>
            <p>
              Het middelpunt van onze keuken is de Mandi bereiding. Mals lamsvlees of kip wordt ruim 4 uur onder de grond gegaard boven smeulende houtskool. De opstijgende stoom en rook doordringen het vlees met een subtiele rooksmaak, terwijl de sappen neerdruppelen op de aromatische basmati rijst.
            </p>
            <p>
              Daarnaast serveren we gerechten als Fahsa en Saltah in gloeiend hete Madaara stenen potten, bedekt met een schuimlaagje vers geklopte groene fenegriek (Helba).
            </p>
          </div>
        </div>

        {/* Story Section 3: Hospitality Banner */}
        <div className="bg-burgundy text-cream p-8 sm:p-12 rounded-2xl border border-sand/40 shadow-xl text-center space-y-6">
          <Sparkles className="w-8 h-8 text-saffron mx-auto" />
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-sand">
            Karama: De Jemenitische Belofte van Gastvrijheid
          </h2>
          <p className="text-sand-light/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            In de Jemenitische cultuur is een gast een eervolle zegen. Samen rondom een grote schaal zitten, verhalen delen en genieten van royaal eten brengt mensen nader tot elkaar. Onze deuren in Scheveningen en Rotterdam staan wijd open voor iedereen.
          </p>

          <Link
            href="/reserve"
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Ervaar de Gastvrijheid — Reserveer een Tafel</span>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <OurStoryContent />
      </main>
      <Footer />
      <MobileBottomBar />
    </LanguageProvider>
  );
}
