export default function TopicList({ items, productNames = false }) {
    return (
        <ul className="program-topics" role="list">
            {items.map(({ title, description, Icon }) => (
                <li className="program-topic" key={title}>
                    <span className="program-topic-icon">
                        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                        <h3 lang={productNames ? 'en' : undefined} translate={productNames ? 'no' : undefined}>{title}</h3>
                        <p>{description}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
