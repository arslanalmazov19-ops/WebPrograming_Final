import { useTranslation } from 'react-i18next';
import { languages, selectLanguage } from '../i18n';

export default function LanguageSwitcher({ className }) {
    const { t, i18n } = useTranslation();

    return (
        <div className={'language-switcher ' + className} role="group" aria-label={t('nav.language')}>
            {languages.map(({ code, label, name }) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    translate="no"
                    aria-label={label + ' · ' + name}
                    aria-pressed={i18n.resolvedLanguage === code}
                    onClick={() => selectLanguage(code)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
