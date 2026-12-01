import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ky from './locales/ky.json';
import ru from './locales/ru.json';

export const languages = [
    { code: 'ky', label: 'KG', name: 'Кыргызча' },
    { code: 'ru', label: 'RU', name: 'Русский' },
    { code: 'en', label: 'EN', name: 'English' }
];

const languageKey = 'engineering-college.language.v1';
const supportedLngs = languages.map(({ code }) => code);

function getInitialLanguage() {
    try {
        const saved = window.localStorage.getItem(languageKey);
        if (supportedLngs.includes(saved)) return saved;
    } catch {
        // Storage may be unavailable in private or restricted browsing contexts.
    }
    return navigator.languages.map(locale => locale.split('-')[0].toLowerCase())
        .find(code => supportedLngs.includes(code)) ?? 'ru';
}

export const i18nReady = i18n.use(initReactI18next).init({
    resources: {
        ky: { translation: ky, mascot: ky.mascot },
        ru: { translation: ru, mascot: ru.mascot },
        en: { translation: en, mascot: en.mascot }
    },
    ns: ['translation', 'mascot'],
    defaultNS: 'translation',
    lng: getInitialLanguage(),
    supportedLngs,
    fallbackLng: 'ru',
    interpolation: { escapeValue: false }
});

export function selectLanguage(code) {
    if (!supportedLngs.includes(code)) return;
    try {
        window.localStorage.setItem(languageKey, code);
    } catch {
        // The current page can still change language without persistence.
    }
    void i18n.changeLanguage(code);
}
