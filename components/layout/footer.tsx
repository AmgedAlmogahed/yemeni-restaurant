'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { YemeniOrnament } from '@/components/ui/yemeni-ornament';
import { useLanguage } from '@/lib/i18n/language-context';
import { BRANCHES, RESTAURANT_BRAND } from '@/lib/data/restaurant-data';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Globe, Calendar, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setLanguage, t, tObj } = useLanguage();

  return (
    <footer className="bg-charcoal text-cream relative overflow-hidden border-t-4 border-terracotta pt-16 pb-28 md:pb-16">
      {/* Subtle Background Watermark Ornament */}
      <YemeniOrnament variant="watermark" size={400} className="absolute -right-20 -bottom-20 text-sand" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-sand/20">
          
          {/* Column 1: Brand & Story */}
          <div className="space-y-4">
            <Logo variant="light" size="lg" />
            <p className="text-sand-light/80 text-sm leading-relaxed mt-2">
              {RESTAURANT_BRAND.shortStory[language] || RESTAURANT_BRAND.shortStory.nl}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={RESTAURANT_BRAND.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-charcoal-light hover:bg-terracotta text-sand hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_BRAND.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-charcoal-light hover:bg-terracotta text-sand hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg text-sand mb-4 flex items-center gap-2">
              <span>{tObj({ nl: 'Snelle Links', en: 'Quick Links', ar: 'روابط سريعة' })}</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-sand-light/80">
              <li>
                <Link href="/" className="hover:text-terracotta transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-terracotta transition-colors">
                  {t('nav.menu')}
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-terracotta transition-colors">
                  {t('nav.locations')}
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-terracotta transition-colors">
                  {t('nav.our_story')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-terracotta transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link href="/reserve" className="text-terracotta font-semibold hover:underline flex items-center gap-1 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t('nav.reserve')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Scheveningen Branch */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-sand flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta" />
              <span>{BRANCHES.scheveningen.name[language] || BRANCHES.scheveningen.name.nl}</span>
            </h4>
            <p className="text-xs text-sand-light/70 leading-normal">
              {BRANCHES.scheveningen.address}<br />
              {BRANCHES.scheveningen.postalCode} {BRANCHES.scheveningen.cityRegion}
            </p>
            <div className="text-xs text-sand-light/80 space-y-1">
              <p className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-terracotta" />
                <a href={`tel:${BRANCHES.scheveningen.phone.replace(/\s+/g, '')}`} className="hover:underline">
                  {BRANCHES.scheveningen.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-saffron" />
                <span>{BRANCHES.scheveningen.openingHours.summary[language] || BRANCHES.scheveningen.openingHours.summary.nl}</span>
              </p>
            </div>
            <Link
              href="/locations/scheveningen"
              className="inline-flex items-center gap-1 text-xs text-terracotta font-medium hover:underline pt-1"
            >
              <span>{t('action.view_branch')}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {/* Column 4: Rotterdam Branch */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-sand flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta" />
              <span>{BRANCHES.rotterdam.name[language] || BRANCHES.rotterdam.name.nl}</span>
            </h4>
            <p className="text-xs text-sand-light/70 leading-normal">
              {BRANCHES.rotterdam.address}<br />
              {BRANCHES.rotterdam.postalCode} {BRANCHES.rotterdam.cityRegion}
            </p>
            <div className="text-xs text-sand-light/80 space-y-1">
              <p className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-terracotta" />
                <a href={`tel:${BRANCHES.rotterdam.phone.replace(/\s+/g, '')}`} className="hover:underline">
                  {BRANCHES.rotterdam.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-saffron" />
                <span>{BRANCHES.rotterdam.openingHours.summary[language] || BRANCHES.rotterdam.openingHours.summary.nl}</span>
              </p>
            </div>
            <Link
              href="/locations/rotterdam"
              className="inline-flex items-center gap-1 text-xs text-terracotta font-medium hover:underline pt-1"
            >
              <span>{t('action.view_branch')}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

        </div>

        {/* Bottom Bar Legal & Language */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-sand-light/60">
          <p>© {new Date().getFullYear()} Yemeni Restaurant B.V. All rights reserved.</p>
          
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-cream transition-colors">
              {tObj({ nl: 'Privacybeleid', en: 'Privacy Policy', ar: 'سياسة الخصوصية' })}
            </Link>
            <Link href="/cookies" className="hover:text-cream transition-colors">
              {tObj({ nl: 'Cookiebeleid', en: 'Cookie Policy', ar: 'سياسة ملفات تعريف الارتباط' })}
            </Link>
            <div className="flex items-center gap-2 border-l border-sand/30 pl-4">
              <button
                onClick={() => setLanguage('nl')}
                className={`hover:text-cream ${language === 'nl' ? 'text-terracotta font-bold' : ''}`}
              >
                NL
              </button>
              <span>|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`hover:text-cream ${language === 'en' ? 'text-terracotta font-bold' : ''}`}
              >
                EN
              </button>
              <span>|</span>
              <button
                onClick={() => setLanguage('ar')}
                className={`hover:text-cream ${language === 'ar' ? 'text-terracotta font-bold' : ''}`}
              >
                AR
              </button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
