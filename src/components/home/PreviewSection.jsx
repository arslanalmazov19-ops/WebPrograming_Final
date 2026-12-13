import { useTranslation } from 'react-i18next';
import Link from '../SiteLink';
import { localizeEntry } from '../../data/localizeEntry';
import HomeSection from './HomeSection';
import { PlaceholderArtwork } from '../content/ContentPlaceholder';
import { ContentDate, ContentImage } from '../content/ContentLists';

export default function PreviewSection({ id, title, entries, emptyMessage, link, kind, getLink }) {
    const { t, i18n } = useTranslation();
    return (
        <HomeSection id={id} title={title} link={link}>
            {entries.length ? (
                <ul className="home-previews" role="list">
                    {entries.map(entry => {
                        const { id: entryId, title, summary, date, image, author } = localizeEntry(entry, i18n.resolvedLanguage);
                        return (
                            <li key={entryId}>
                                <article className={'home-preview home-preview-' + kind}>
                                    {image ? <ContentImage image={image} /> : <PlaceholderArtwork kind={kind} />}
                                    <div className="home-preview-copy">
                                        <ContentDate date={date} />
                                        <h3>{getLink ? (
                                            // The link stretches over the whole card, so a tap on the photo opens it too.
                                            <Link className="home-preview-link" to={getLink(entryId)}>{title}</Link>
                                        ) : title}</h3>
                                        {author ? <p className="entry-author">{t('content.byAuthor', { author })}</p> : null}
                                        <p className="home-preview-summary">{summary}</p>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="home-preview-empty">{emptyMessage}</p>
            )}
        </HomeSection>
    );
}
