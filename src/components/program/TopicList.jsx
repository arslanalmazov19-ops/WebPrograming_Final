import { useTranslation } from 'react-i18next';
export default function TopicList({ items, productNames = false }) {
    const { t } = useTranslation();
    return (
        <ul className="program-topics" role="list">
            {items.map(({ title, description, Icon }) => (
                <li className="program-topic" key={title}>
                    <span className="program-topic-icon">
                        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                        <h3
                            id={productNames ? 'tech-' + description.split('.').at(-1) : undefined}
                            tabIndex={productNames ? -1 : undefined}
                            lang={productNames ? 'en' : undefined}
                            translate={productNames ? 'no' : undefined}
                        >{productNames ? title : t(title)}</h3>
                        <p>{t(description)}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
