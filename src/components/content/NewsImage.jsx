import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Expand, X } from 'lucide-react';
import { ContentImage } from './ContentLists';
import '../../styles/news-images.css';

const posterIds = new Set(['ai-open-lecture-2026']);

export default function NewsImage({ id, image, title, cover = false }) {
    const { t } = useTranslation();
    const trigger = useRef(null);
    const dialog = useRef(null);
    const contained = cover || posterIds.has(id) || image.height > image.width;
    const frame = cover ? 'news-cover' : 'entry-image';

    function openImage() {
        trigger.current.focus({ preventScroll: true });
        dialog.current.showModal();
    }

    function closeImage() {
        const viewer = dialog.current;
        if (viewer.hasAttribute('data-closing')) return;
        viewer.setAttribute('data-closing', '');
        const exit = viewer.getAnimations().find(animation => animation.animationName === 'news-image-exit');
        if (exit) exit.finished.then(() => viewer.close(), () => viewer.close());
        else viewer.close();
    }

    function restoreFocus(event) {
        event.currentTarget.removeAttribute('data-closing');
        trigger.current?.focus({ preventScroll: true });
    }

    return (
        <>
            <button
                ref={trigger}
                type="button"
                className={frame + ' news-image-trigger' + (contained ? ' news-image-contained' : '')}
                aria-haspopup="dialog"
                aria-label={t('news.openImage', { title })}
                onClick={openImage}
            >
                <ContentImage image={image} />
                <span className="news-image-expand" aria-hidden="true"><Expand size={16} /></span>
            </button>
            <dialog
                ref={dialog}
                className="news-image-dialog"
                aria-label={t('news.imageViewer', { title })}
                onClose={restoreFocus}
                onCancel={event => {
                    event.preventDefault();
                    closeImage();
                }}
                onClick={event => {
                    if (event.target === event.currentTarget) closeImage();
                }}
            >
                <div className="news-image-panel">
                    <button type="button" className="news-image-close" aria-label={t('news.closeImage')} onClick={closeImage}>
                        <X size={21} aria-hidden="true" />
                    </button>
                    <ContentImage image={image} />
                </div>
            </dialog>
        </>
    );
}
