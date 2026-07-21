'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'nl' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string, fallback?: string) => string;
  tObj: <T>(obj: { nl: T; en: T; ar?: T }) => T;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { nl: 'Home', en: 'Home', ar: 'الرئيسية' },
  'nav.menu': { nl: 'Menukaart', en: 'Menu', ar: 'قائمة الطعام' },
  'nav.locations': { nl: 'Vestigingen', en: 'Locations', ar: 'الفروع' },
  'nav.scheveningen': { nl: 'Scheveningen / Den Haag', en: 'Scheveningen / The Hague', ar: 'شيفينينغن / لاهاي' },
  'nav.rotterdam': { nl: 'Rotterdam Waterfront', en: 'Rotterdam Waterfront', ar: 'روتردام الواجهة البحرية' },
  'nav.our_story': { nl: 'Ons Verhaal', en: 'Our Story', ar: 'قصتنا' },
  'nav.contact': { nl: 'Contact', en: 'Contact', ar: 'اتصل بنا' },
  'nav.reserve': { nl: 'Tafel Reserveren', en: 'Reserve a Table', ar: 'حجز طاولة' },

  // Common CTAs & Actions
  'action.reserve': { nl: 'Tafel Reserveren', en: 'Reserve a Table', ar: 'حجز طاولة' },
  'action.explore_menu': { nl: 'Bekijk Menukaart', en: 'Explore Menu', ar: 'استكشف القائمة' },
  'action.call': { nl: 'Bellen', en: 'Call Us', ar: 'اتصال' },
  'action.directions': { nl: 'Routebeschrijving', en: 'Get Directions', ar: 'الاتجاهات' },
  'action.view_branch': { nl: 'Bekijk Vestiging', en: 'View Location', ar: 'عرض الفرع' },
  'action.whatsapp': { nl: 'WhatsApp Reservering', en: 'WhatsApp Booking', ar: 'حجز عبر واتساب' },

  // Statuses
  'status.open_now': { nl: 'Nu Open', en: 'Open Now', ar: 'مفتوح الآن' },
  'status.closed': { nl: 'Momenteel Gesloten', en: 'Closed Now', ar: 'مغلق الآن' },

  // Footer & Disclaimer
  'footer.tagline': {
    nl: 'Authentieke Jemenitische gastvrijheid en traditionele mandi gerechten in Scheveningen en Rotterdam.',
    en: 'Authentic Yemeni hospitality and traditional mandi slow-cooked dishes in Scheveningen and Rotterdam.',
    ar: 'كرم الضيافة اليمني الأصيل وأطباق المندي التقليدية في شيفينينغن وروتردام.'
  },
  'footer.verification_note': {
    nl: 'Alle vestigingsgegevens zijn centraal beheerd. Vragen of aanpassingen? Neem rechtstreeks contact met ons op.',
    en: 'All branch data is centrally managed. For updates, please contact restaurant management directly.',
    ar: 'جميع بيانات الفروع مدارة مركزياً. للتحديثات يرجى الاتصال بإدارة المطعم مباشرة.'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('yemeni_lang') as Language;
      if (saved && (saved === 'nl' || saved === 'en' || saved === 'ar')) {
        return saved;
      }
    }
    return 'nl';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('yemeni_lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
  }, [language]);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const t = (key: string, fallback?: string): string => {
    if (translations[key] && translations[key][language]) {
      return translations[key][language];
    }
    return fallback || key;
  };

  const tObj = <T,>(obj: { nl: T; en: T; ar?: T }): T => {
    if (language === 'ar' && obj.ar) return obj.ar;
    if (language === 'en' && obj.en) return obj.en;
    return obj.nl;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t, tObj }}>
      <div dir={dir} className={language === 'ar' ? 'font-arabic' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
