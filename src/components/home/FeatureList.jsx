export default function FeatureList({ items, compact = false }) {
    return (
        <ul className={compact ? 'home-features home-features-compact' : 'home-features'} role="list">
            {items.map(({ title, description, Icon }) => (
                <li key={title}>
                    <Icon className="home-feature-icon" size={28} strokeWidth={1.65} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                </li>
            ))}
        </ul>
    );
}
