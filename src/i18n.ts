import { useCallback, useEffect, useState } from 'react';
import type { Lang, Localized } from './data/menu';

const STORAGE_KEY = 'assyria-menu-lang';

export const ui = {
  searchPlaceholder: { en: 'Search the menu…', ar: 'ابحث في المنيو…' },
  noResults: {
    en: 'No dishes match “{q}”. Try another name, in Arabic or English.',
    ar: 'لا يوجد صنف باسم «{q}». جرّب اسماً آخر بالعربي أو الإنكليزي.',
  },
  skip: { en: 'Skip to menu', ar: 'انتقل إلى المنيو' },
  results: { en: 'Results', ar: 'نتائج البحث' },
  clear: { en: 'Clear search', ar: 'مسح البحث' },
  sideChoice: { en: 'Choice of side', ar: 'اختر الطبق الجانبي' },
  or: { en: 'or', ar: 'أو' },
  contact: { en: 'Contact', ar: 'تواصل معنا' },
  viewOnMap: { en: 'View on map', ar: 'الموقع على الخريطة' },
  onInstagram: { en: 'on Instagram', ar: 'على إنستغرام' },
  onFacebook: { en: 'on Facebook', ar: 'على فيسبوك' },
  onWhatsApp: { en: 'on WhatsApp', ar: 'على واتساب' },
  callPhone: { en: 'Call', ar: 'اتصل بـ' },
  website: { en: 'website', ar: 'الموقع الإلكتروني لـ' },
  opensNewTab: { en: '(opens in a new tab)', ar: '(يفتح في تبويب جديد)' },
  phone: { en: 'Phone', ar: 'هاتف' },
  categories: { en: 'Menu sections', ar: 'أقسام المنيو' },
  rights: { en: 'Prices in Iraqi Dinar', ar: 'الأسعار بالدينار العراقي' },
  viewPhoto: { en: 'View photo', ar: 'عرض الصورة' },
  musicPlay: { en: 'Play music', ar: 'تشغيل الموسيقى' },
  musicStop: { en: 'Stop music', ar: 'إيقاف الموسيقى' },
  close: { en: 'Close', ar: 'إغلاق' },
  imagesNote: {
    en: 'Images are for illustration only',
    ar: 'الصور للتوضيح فقط وقد يختلف التقديم',
  },
} satisfies Record<string, Localized>;

export function formatPrice(price: number, lang: Lang) {
  const n = price.toLocaleString('en-US');
  return lang === 'ar' ? `${n} د.ع` : `${n} IQD`;
}

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.startsWith('ar') ? 'ar' : 'en';
}

export function useLang() {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), []);
  const t = useCallback((s: Localized) => s[lang], [lang]);

  return { lang, toggle, t };
}

/** Normalizes Arabic/English text for forgiving search. */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '') // tashkeel + tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}
