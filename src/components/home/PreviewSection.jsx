import HomeSection from './HomeSection';
import ContentPlaceholder, { PlaceholderArtwork } from '../content/ContentPlaceholder';
import { ContentDate, ContentImage } from '../content/ContentLists';

export default function PreviewSection({ id, title, entries, emptyMessage, link, kind }) {
    return (
        <HomeSection id={id} title={title} link={link}>
            {entries.length ? (
                <ul className="home-previews" role="list">
                    {entries.slice(0, 3).map(({ id: entryId, title, summary, date, image }) => (
                        <li key={entryId}>
                            <article className="home-preview">
                                {image ? <ContentImage image={image} /> : <PlaceholderArtwork kind={kind} />}
                                <ContentDate date={date} />
                                <h3>{title}</h3>
                                <p>{summary}</p>
                            </article>
                        </li>
                    ))}
                </ul>
            ) : (
                <ContentPlaceholder kind={kind} message={emptyMessage} />
            )}
        </HomeSection>
    );
}
