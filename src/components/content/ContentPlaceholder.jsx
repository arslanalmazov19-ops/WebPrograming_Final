import { useTranslation } from 'react-i18next';
import { Award, FolderCode, Image, Newspaper, UserRound, UsersRound } from 'lucide-react';
import '../../styles/placeholders.css';

const contentKinds = {
    teacher: { Icon: UserRound, label: 'content.teacherImage' },
    student: { Icon: UsersRound, label: 'content.studentImage' },
    project: { Icon: FolderCode, label: 'content.projectImage' },
    achievement: { Icon: Award, label: 'content.achievementImage' },
    news: { Icon: Newspaper, label: 'content.newsImage' }
};

export function PlaceholderArtwork({ kind, className = '' }) {
    const { Icon } = contentKinds[kind] ?? { Icon: Image };
    return (
        <div className={'media-placeholder-art media-placeholder-' + kind + ' ' + className} aria-hidden="true">
            <Icon size={38} strokeWidth={1.5} />
        </div>
    );
}

export default function ContentPlaceholder({ kind, message }) {
    const { t } = useTranslation();
    const { label } = contentKinds[kind];
    return (
        <div className={'content-placeholder content-placeholder-' + kind}>
            <PlaceholderArtwork kind={kind} />
            <div className="content-placeholder-copy">
                <p className="content-placeholder-label">{t(label)}</p>
                <p>{message}</p>
            </div>
        </div>
    );
}
