import { useTranslation } from 'react-i18next';
import { localizeEntry } from '../../data/localizeEntry';
import { ContentImage } from './ContentLists';
import { PlaceholderArtwork } from './ContentPlaceholder';

export default function PhotoFeature({ image, kind, label }) {
    const { t, i18n } = useTranslation();
    const photo = image && localizeEntry({ image }, i18n.resolvedLanguage).image;
    return (
        <figure className={'photo-feature photo-feature-' + kind}>
            {photo ? <ContentImage image={photo} className="photo-feature-media" /> : (
                <PlaceholderArtwork kind={kind} className="photo-feature-media" />
            )}
            <figcaption>
                <span>{t(label)}</span>
                {!photo ? <small>{t('content.photos.pending')}</small> : null}
            </figcaption>
        </figure>
    );
}
