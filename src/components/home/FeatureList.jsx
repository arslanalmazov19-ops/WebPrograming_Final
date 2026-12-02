import { useTranslation } from 'react-i18next';
export default function FeatureList({ items, compact = false }) {
    const { t } = useTranslation();
    return (
        <ul className={compact ? 'home-features home-features-compact' : 'home-features'} role="list">
            {items.map(({ title, description, Icon }) => (
                <li key={title}>
                    <Icon className="home-feature-icon" size={28} strokeWidth={1.65} aria-hidden="true" />
                    <h3>{t(title)}</h3>
                    <p>{t(description)}</p>
                </li>
            ))}
        </ul>
    );
}
