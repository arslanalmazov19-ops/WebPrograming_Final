import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { languages } from '../../i18n';
import { localizeEntry } from '../../data/localizeEntry';
import Link from '../SiteLink';
import ContentPlaceholder, { PlaceholderArtwork } from './ContentPlaceholder';

const dateFormatters = Object.fromEntries(languages.map(({ code }) => [
    code, new Intl.DateTimeFormat(code, { dateStyle: 'long', timeZone: 'UTC' })
]));

export function ContentImage({ image, className }) {
    return (
        <img
            className={className}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            style={image.position ? { objectPosition: image.position } : undefined}
            loading="lazy"
            decoding="async"
        />
    );
}

export function ContentDate({ date }) {
    const { i18n } = useTranslation();
    const timestamp = Date.parse(date);
    return Number.isFinite(timestamp) ? <time dateTime={date}>{dateFormatters[i18n.resolvedLanguage].format(timestamp)}</time> : null;
}

export function ProfileGrid({ profiles, emptyMessage, kind }) {
    const { i18n } = useTranslation();
    if (!profiles.length) return <ContentPlaceholder kind={kind} message={emptyMessage} />;

    return (
        <ul className="profile-grid" role="list">
            {profiles.map(profile => {
                const { id, name, image, subjects, bio } = localizeEntry(profile, i18n.resolvedLanguage);
                return (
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
                );
            })}
        </ul>
    );
}

export function EntryList({ entries, emptyMessage, categories = [], getRoute, layout = 'grid', kind, renderImage, anchorPrefix }) {
    const { t, i18n } = useTranslation();
    const { hash } = useLocation();
    if (!entries.length) return kind
        ? <ContentPlaceholder kind={kind} message={emptyMessage} />
        : <p className="editorial-empty">{emptyMessage}</p>;

    return (
        <ul className={'entry-list entry-list-' + layout} role="list">
            {entries.map(entry => {
                const { id, title, summary, image, date, category, url, author } = localizeEntry(entry, i18n.resolvedLanguage);
                const label = categories.find(item => item.id === category)?.label;
                return (
                    <li
                        key={id}
                        id={anchorPrefix ? anchorPrefix + id : undefined}
                        className={anchorPrefix && hash === '#' + anchorPrefix + id ? 'entry-targeted' : undefined}
                    >
                        <article className={kind === 'partner' ? 'entry entry-partner' : 'entry'}>
                            {image
                                ? renderImage?.({ id, image, title }) ?? <ContentImage image={image} className="entry-image" />
                                : kind ? <PlaceholderArtwork className="entry-image" kind={kind} /> : null}
                            <div className="entry-text">
                                {label || date ? (
                                    <p className="entry-meta">
                                        {label ? <span>{t(label)}</span> : null}
                                        <ContentDate date={date} />
                                    </p>
                                ) : null}
                                <h3>{getRoute ? (
                                    <Link to={getRoute(id)}>
                                        {title} <ArrowRight size={17} aria-hidden="true" />
                                    </Link>
                                ) : title}</h3>
                                {author ? <p className="entry-author">{t('content.byAuthor', { author })}</p> : null}
                                <p>{summary}</p>
                                {url ? (
                                    <a href={url} className="editorial-link" aria-label={t('content.moreAbout', { title })}>
                                        {t('content.more')} <ArrowUpRight size={16} aria-hidden="true" />
                                    </a>
                                ) : null}
                            </div>
                        </article>
                    </li>
                );
            })}
        </ul>
    );
}
