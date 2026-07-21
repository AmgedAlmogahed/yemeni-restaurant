'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import { useLanguage, Language } from '@/lib/i18n/language-context';
import { Phone, MapPin, Calendar, Globe, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { BRANCHES } from '@/lib/data/restaurant-data';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t, tObj } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileMenuOpen(false);
      setBranchDropdownOpen(false);
      setLangDropdownOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/menu', label: t('nav.menu') },
    {
      href: '/locations',
      label: t('nav.locations'),
      hasDropdown: true,
      subLinks: [
        { href: '/locations', label: tObj({ nl: 'Alle Vestigingen Overview', en: 'All Locations Overview', ar: 'جميع الفروع' }) },
        { href: '/locations/scheveningen', label: BRANCHES.scheveningen.name[language] || BRANCHES.scheveningen.name.nl },
        { href: '/locations/rotterdam', label: BRANCHES.rotterdam.name[language] || BRANCHES.rotterdam.name.nl }
      ]
    },
    { href: '/our-story', label: t('nav.our_story') },
    { href: '/contact', label: t('nav.contact') }
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'nl', label: 'Nederlands', flag: '🇳🇱' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'ar', label: 'العربية', flag: '🇾🇪' }
  ];

  const isHome = pathname === '/';
  const headerBgClass = isScrolled || !isHome
    ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-sand/30 text-charcoal'
    : 'bg-gradient-to-b from-charcoal/80 via-charcoal/40 to-transparent text-white';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}>
      {/* Top Banner Notice */}
      <div className="bg-burgundy text-cream text-xs py-1 px-4 text-center font-medium border-b border-sand/20 hidden sm:block">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-saffron animate-pulse" />
          <span>
            {tObj({
              nl: 'Authentiek Jemenitisch eten in Scheveningen & Rotterdam — 100% Halal',
              en: 'Authentic Yemeni dining in Scheveningen & Rotterdam — 100% Halal Certified',
              ar: 'مطعم يمني أصيل في شيفينينغن وروتردام — حلال 100%'
            })}
          </span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Logo
            variant={isScrolled || !isHome ? 'color' : 'light'}
            size="md"
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.hasDropdown && pathname.startsWith('/locations'));

              if (link.hasDropdown) {
                return (
                  <div key={link.href} className="relative group">
                    <button
                      onClick={() => setBranchDropdownOpen(!branchDropdownOpen)}
                      onMouseEnter={() => setBranchDropdownOpen(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md font-medium text-sm transition-colors ${
                        isActive
                          ? 'text-terracotta font-semibold'
                          : isScrolled || !isHome
                          ? 'text-charcoal hover:text-terracotta'
                          : 'text-cream hover:text-white'
                      }`}
                      aria-expanded={branchDropdownOpen}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>

                    {/* Submenu Dropdown */}
                    <div
                      onMouseLeave={() => setBranchDropdownOpen(false)}
                      className={`absolute left-0 top-full pt-2 w-64 transition-all duration-200 ${
                        branchDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      <div className="bg-cream-light text-charcoal rounded-xl shadow-xl border border-sand/40 p-2 overflow-hidden">
                        {link.subLinks?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                              pathname === sub.href
                                ? 'bg-sand/30 text-terracotta font-medium'
                                : 'hover:bg-sand/20 text-charcoal'
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md font-medium text-sm transition-colors ${
                    isActive
                      ? 'text-terracotta font-semibold'
                      : isScrolled || !isHome
                      ? 'text-charcoal hover:text-terracotta'
                      : 'text-cream hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Language Switcher & Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors border ${
                  isScrolled || !isHome
                    ? 'border-sand/50 text-charcoal hover:bg-sand/20'
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
                aria-label="Change Language"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{language.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-cream-light text-charcoal rounded-xl shadow-xl border border-sand/40 p-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left rounded-lg transition-colors ${
                        language === lang.code ? 'bg-terracotta text-white font-semibold' : 'hover:bg-sand/20'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <Link
              href="/reserve"
              className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white px-5 py-2.5 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>{t('nav.reserve')}</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            {/* Quick Lang Switcher on Mobile */}
            <button
              onClick={() => {
                const nextLang = language === 'nl' ? 'en' : language === 'en' ? 'ar' : 'nl';
                setLanguage(nextLang);
              }}
              className={`p-2 rounded-lg text-xs font-bold uppercase ${
                isScrolled || !isHome ? 'text-charcoal bg-sand/20' : 'text-white bg-white/10'
              }`}
            >
              {language}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl focus:outline-none ${
                isScrolled || !isHome ? 'text-charcoal hover:bg-sand/20' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bg-cream-light/98 backdrop-blur-xl border-b border-sand/40 shadow-2xl p-6 transition-all animate-fadeIn z-50 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col">
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl text-base font-semibold transition-colors ${
                    pathname === link.href ? 'bg-terracotta text-white' : 'text-charcoal hover:bg-sand/20'
                  }`}
                >
                  {link.label}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-6 flex flex-col gap-1 mt-1 border-l-2 border-sand/40">
                    <Link
                      href="/locations/scheveningen"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 px-3 text-sm text-coffee hover:text-terracotta"
                    >
                      • {BRANCHES.scheveningen.name[language] || BRANCHES.scheveningen.name.nl}
                    </Link>
                    <Link
                      href="/locations/rotterdam"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 px-3 text-sm text-coffee hover:text-terracotta"
                    >
                      • {BRANCHES.rotterdam.name[language] || BRANCHES.rotterdam.name.nl}
                    </Link>
                  </div>
                )}
              </div>
            ))}

            <hr className="border-sand/40 my-2" />

            {/* Language Selector in Mobile Drawer */}
            <div className="flex items-center justify-around bg-cream p-2 rounded-xl border border-sand/30">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    language === lang.code ? 'bg-terracotta text-white font-semibold shadow-sm' : 'text-charcoal'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                </button>
              ))}
            </div>

            <Link
              href="/reserve"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-terracotta text-white py-3.5 rounded-xl font-semibold shadow-md active:scale-95"
            >
              <Calendar className="w-5 h-5" />
              <span>{t('nav.reserve')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
