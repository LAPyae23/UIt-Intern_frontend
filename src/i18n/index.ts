import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en.json';
import my from '@/locales/my.json';

const LANG_KEY = 'uit-intern-lang';

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'my', label: 'မြန်မာ' },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

const savedLang = (typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null) as LanguageCode | null;
const initialLang = savedLang && ['en', 'my'].includes(savedLang) ? savedLang : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, my: { translation: my } },
    lng: initialLang,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

i18n.on('languageChanged', (lng) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem(LANG_KEY, lng);
});

export { i18n };
