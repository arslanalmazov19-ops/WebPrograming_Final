import { useTranslation } from 'react-i18next';
import { localizeEntry } from '../../data/localizeEntry';
import HomeSection from './HomeSection';
import ContentPlaceholder, { PlaceholderArtwork } from '../content/ContentPlaceholder';
import { ContentDate, ContentImage } from '../content/ContentLists';

export default function PreviewSection({ id, title, entries, emptyMessage, link, kind }) {
    const { t, i18n } = useTranslation();
    return (
        <HomeSection id={id} title={title} link={link}>
            {entries.length ? (
                <ul className="home-previews" role="list">
                    {entries.slice(0, 3).map(entry => {
                        const { id: entryId, title, summary, date, image, author } = localizeEntry(entry, i18n.resolvedLanguage);
                        return (
                            <li key={entryId}>
                                <article className={'home-preview home-preview-' + kind}>
                                    {image ? <ContentImage image={image} /> : <PlaceholderArtwork kind={kind} />}
                                    <ContentDate date={date} />
                                    <h3>{title}</h3>
                                    {author ? <p className="entry-author">{t('content.byAuthor', { author })}</p> : null}
                                    <p>{summary}</p>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <ContentPlaceholder kind={kind} message={emptyMessage} />
            )}
        </HomeSection>
    );
}
