'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/language-context';
import { Branch, BRANCHES, MENU_ITEMS } from '@/lib/data/restaurant-data';
import { MapPin, Phone, Clock, Calendar, Navigation, ShieldCheck, Car, Bus, MessageCircle, ExternalLink } from 'lucide-react';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';

interface LocationDetailClientProps {
  branchKey: 'scheveningen' | 'rotterdam';
}

export const LocationDetailClient: React.FC<LocationDetailClientProps> = ({ branchKey }) => {
  const { language, t, tObj } = useLanguage();
  const [mapConsent, setMapConsent] = useState(false);

  const b = BRANCHES[branchKey];
  const branchMenu = MENU_ITEMS.slice(0, 4);

  return (
    <div className="pt-20 pb-20 bg-cream min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[380px] w-full bg-charcoal">
        <Image
          src={b.image}
          alt={b.name[language] || b.name.nl}
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center text-white space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta text-white text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>{b.cityRegion}</span>
            </span>
            <h1 className="font-serif font-bold text-3xl sm:text-6xl text-cream tracking-tight">
              {b.name[language] || b.name.nl}
            </h1>
            <p className="text-sand-light text-base sm:text-xl font-medium max-w-2xl mx-auto">
              {b.address}, {b.postalCode} {b.cityRegion}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        
        {/* Quick Action Card Overlay */}
        <div className="bg-cream-light p-6 rounded-2xl border border-sand/40 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-sand/30 pb-3 md:pb-0 md:pr-4">
            <div className="p-3 rounded-xl bg-terracotta/10 text-terracotta">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-charcoal/60 font-semibold">Openingstijden</p>
              <p className="text-xs font-bold text-burgundy">{b.openingHours.summary[language] || b.openingHours.summary.nl}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-sand/30 pb-3 md:pb-0 md:pr-4">
            <div className="p-3 rounded-xl bg-terracotta/10 text-terracotta">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-charcoal/60 font-semibold">Telefoonnummer</p>
              <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="text-xs font-bold text-terracotta hover:underline">
                {b.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <a
              href={`https://wa.me/${b.whatsapp}?text=${encodeURIComponent(`Hallo Yemeni Restaurant ${b.city}, ik wil graag reserveren.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-3 rounded-xl font-bold text-xs shadow transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Reserveren</span>
            </a>
          </div>

          <div className="flex items-center justify-center">
            <Link
              href={`/reserve?branch=${b.id}`}
              className="w-full flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white py-3 rounded-xl font-bold text-xs shadow transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Direct Reserveren</span>
            </Link>
          </div>

        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Features & Atmosphere */}
            <div className="bg-cream-light p-8 rounded-2xl border border-sand/40 space-y-4">
              <h2 className="font-serif font-bold text-2xl text-burgundy">Over deze vestiging</h2>
              <YemeniOrnament variant="divider" size={20} className="my-2" />
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {b.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-cream p-3 rounded-xl border border-sand/30 text-sm font-medium text-burgundy">
                    <span className="w-2 h-2 rounded-full bg-terracotta mt-2 flex-shrink-0" />
                    <span>{feat[language] || feat.nl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Parking & Public Transit */}
            <div className="bg-cream-light p-8 rounded-2xl border border-sand/40 space-y-6">
              <h2 className="font-serif font-bold text-2xl text-burgundy">Bereikbaarheid & Parkeren</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-cream border border-sand/30">
                  <Car className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-burgundy mb-1">Parkeren</h4>
                    <p className="text-xs text-charcoal/80 leading-relaxed">{b.parkingInfo[language] || b.parkingInfo.nl}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-cream border border-sand/30">
                  <Bus className="w-5 h-5 text-saffron flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-burgundy mb-1">Openbaar Vervoer</h4>
                    <p className="text-xs text-charcoal/80 leading-relaxed">{b.publicTransport[language] || b.publicTransport.nl}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map with Cookie Consent */}
            <div className="bg-cream-light p-8 rounded-2xl border border-sand/40 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-2xl text-burgundy">Locatie op de Kaart</h2>
                <a
                  href={b.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-terracotta font-bold hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {!mapConsent ? (
                <div className="relative h-80 w-full rounded-2xl bg-charcoal/90 text-white flex flex-col items-center justify-center p-6 text-center space-y-4 border border-sand/40">
                  <MapPin className="w-10 h-10 text-saffron" />
                  <h3 className="font-serif font-bold text-xl text-sand">Interactieve Kaart Laden</h3>
                  <p className="text-xs text-sand-light/80 max-w-md">
                    Voor het laden van de interactieve Google Maps kaart is toestemming voor functionele cookies vereist.
                  </p>
                  <button
                    onClick={() => setMapConsent(true)}
                    className="px-6 py-2.5 bg-terracotta hover:bg-terracotta-hover text-white rounded-xl text-xs font-bold shadow"
                  >
                    Kaart Toestaan & Laden
                  </button>
                </div>
              ) : (
                <div className="h-96 w-full rounded-2xl overflow-hidden shadow border border-sand/40">
                  <iframe
                    src={b.embedMapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Google Map - Yemeni Restaurant ${b.city}`}
                  />
                </div>
              )}
            </div>

          </div>

          {/* Sidebar Hours Table */}
          <div className="space-y-6">
            <div className="bg-burgundy text-cream p-8 rounded-2xl border border-sand/40 shadow-xl space-y-6">
              <h3 className="font-serif font-bold text-2xl text-sand flex items-center gap-2">
                <Clock className="w-5 h-5 text-terracotta" />
                <span>Wekelijks Schema</span>
              </h3>

              <div className="space-y-2.5 text-xs text-sand-light border-t border-sand/20 pt-4">
                {b.openingHours.weekly.map((w, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1 border-b border-sand/10">
                    <span className="font-medium text-cream">{w.day[language] || w.day.nl}</span>
                    <span className="font-bold text-saffron">{w.hours}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                <Link
                  href={`/reserve?branch=${b.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white py-3.5 rounded-xl font-bold text-sm shadow active:scale-95 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Tafel Reserveren in {b.city}</span>
                </Link>

                <a
                  href={b.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-coffee/80 hover:bg-coffee text-cream py-3 rounded-xl font-bold text-xs border border-sand/30"
                >
                  <Navigation className="w-4 h-4 text-saffron" />
                  <span>Routebeschrijving</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
