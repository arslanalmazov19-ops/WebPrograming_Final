import { Link } from 'react-router-dom';
import ContentPlaceholder, { PlaceholderArtwork } from './ContentPlaceholder';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });

export function ContentImage({ image, className }) {
    return (
        <img
            className={className}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
        />
    );
}

export function ContentDate({ date }) {
    const timestamp = Date.parse(date);
    return Number.isFinite(timestamp) ? <time dateTime={date}>{dateFormatter.format(timestamp)}</time> : null;
}

export function ProfileGrid({ profiles, emptyMessage, kind }) {
    if (!profiles.length) return <ContentPlaceholder kind={kind} message={emptyMessage} />;

    return (
        <ul className="profile-grid" role="list">
            {profiles.map(({ id, name, image, subjects, bio }) => (
                <li key={id}>
                    <article className="profile-card">
                        {image ? <ContentImage image={image} className="profile-image" /> : (
                            <PlaceholderArtwork className="profile-image" kind={kind} />
                        )}
                        <div className="profile-content">
                            <h3>{name}</h3>
                            {subjects?.length ? <p className="profile-subjects">{subjects.join(', ')}</p> : null}
                            <p>{bio}</p>
                        </div>
                    </article>
                </li>
            ))}
        </ul>
    );
}

export function EntryList({ entries, emptyMessage, categories = [], getRoute, layout = 'grid', kind }) {
    if (!entries.length) return kind
        ? <ContentPlaceholder kind={kind} message={emptyMessage} />
        : <p className="editorial-empty">{emptyMessage}</p>;

    return (
        <ul className={'entry-list entry-list-' + layout} role="list">
            {entries.map(({ id, title, summary, image, date, category, url }) => {
                const label = categories.find(item => item.id === category)?.label;
                return (
                    <li key={id}>
                        <article className="entry">
                            {image
                                ? <ContentImage image={image} className="entry-image" />
                                : kind ? <PlaceholderArtwork className="entry-image" kind={kind} /> : null}
                            <div className="entry-text">
                                {label || date ? (
                                    <p className="entry-meta">
                                        {label ? <span>{label}</span> : null}
                                        <ContentDate date={date} />
                                    </p>
                                ) : null}
                                <h3>{getRoute ? <Link to={getRoute(id)}>{title}</Link> : title}</h3>
                                <p>{summary}</p>
                                {url ? <a href={url} className="editorial-link">Подробнее<span className="editorial-sr"> о записи «{title}»</span></a> : null}
                            </div>
                        </article>
                    </li>
                );
            })}
        </ul>
    );
}
