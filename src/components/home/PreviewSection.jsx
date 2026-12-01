import HomeSection from './HomeSection';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });

export default function PreviewSection({ id, title, entries, emptyMessage, link }) {
    return (
        <HomeSection id={id} title={title} link={link}>
            {entries.length ? (
                <ul className="home-previews" role="list">
                    {entries.slice(0, 3).map(({ id: entryId, title, summary, date, image }) => (
                        <li key={entryId}>
                            <article className="home-preview">
                                {image ? (
                                    <img
                                        src={image.src}
                                        alt={image.alt}
                                        width={image.width}
                                        height={image.height}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                ) : null}
                                {date ? <time dateTime={date}>{dateFormatter.format(new Date(date))}</time> : null}
                                <h3>{title}</h3>
                                <p>{summary}</p>
                            </article>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="home-empty">{emptyMessage}</p>
            )}
        </HomeSection>
    );
}
