import { Settings2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { updateEmiPreference, useEmiPreferences } from './emiPreferences';

const fields = ['visible', 'animate', 'automaticSpeech'];

export default function EmiSettings() {
    const { t } = useTranslation('mascot');
    const settings = useEmiPreferences();

    return (
        <details className="emi-settings">
            <summary><Settings2 size={16} aria-hidden="true" />{t('settings.title')}</summary>
            <div className="emi-settings-options">
                {fields.map(name => (
                    <label key={name}>
                        <input type="checkbox" checked={settings[name]} onChange={event => updateEmiPreference(name, event.target.checked)} />
                        {t('settings.' + name)}
                    </label>
                ))}
                <p>{t('settings.description')}</p>
            </div>
        </details>
    );
}
